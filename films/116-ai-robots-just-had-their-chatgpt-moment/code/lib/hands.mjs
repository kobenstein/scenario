// Hands are what this film is about. Yours and the robot's share one skeleton, so the same gesture can be compared: yours is skin in a yellow sleeve, his is shell with dark joints.
// Units: 100 = length of the palm. handS = from the side, handT = from above, fist = closed round a bar.
import { clamp, even, form, halo, limb, mix, orb, P, scaled, sh, trace } from '../../../../bausatz/index.mjs';
import { along, between, lampFor, lightOn, matter, oval, part, put, towards } from './matter.mjs';

// ── whose hand ──
const skin = (ground, lit, dark, sleeve) => ({ skin: matter(ground, lit, dark, lit), sleeve });
/** Your hand (the skin of LOOK.yellow) in the yellow sleeve, and hands for other people: palmOf('#865843', '#ffd598', '#402829', matter(…)) */
export const YOURS = skin('#b67d57', '#f8ca97', '#68402f', matter('#eca426', '#ffe89c', '#874713', '#fff3c4'));
export const palmOf = skin;

/** The shell of the robot in the light of a flame, of the day, of the moon and of a machine hall, and before any lamp is on */
export const SHELL = {
  dark: { shell: matter('#1b2256', '#2f3b86', '#0c1138', '#4150a6'), joint: matter('#0a0d2c', '#1c2458', '#060820', '#27306c') },
  flame: { shell: matter('#d6a35a', '#ffecb8', '#4a3d62', '#fffbe4'), joint: matter('#1b1a3a', '#a9793f', '#0a0c26', '#f0c77d') },
  day: { shell: matter('#d9cdb6', '#fff6df', '#8078a0', '#ffffff'), joint: matter('#2c2b58', '#8a88c4', '#171842', '#c9c6ee') },
  moon: { shell: matter('#7585c2', '#cdd9ff', '#262c68', '#f3f7ff'), joint: matter('#10153f', '#5a72c8', '#070a26', '#a9bdf5') },
  hall: { shell: matter('#b9b4c6', '#ffeccb', '#4c4a80', '#fffaf0'), joint: matter('#1f2150', '#9a86a8', '#0e1033', '#ffd9a0') },
};
/** Half way from one light to another, in steps */
export const shellBetween = (from, to, share) => ({ shell: between(from.shell, to.shell, share), joint: between(from.joint, to.joint, share) });

// ── gestures ──
// f = bend of the three joints of the index finger, fan = how much more every further finger bends, th = angle of the thumb and bend of its tip, each = own bends for single fingers
export const POSES = {
  rest: { f: [0.3, 0.5, 0.3], fan: 0.08, th: [0.5, -0.1] },
  flat: { f: [0.02, 0.05, 0.04], fan: 0.02, th: [0.3, -0.1] },
  hover: { f: [0.12, 0.5, 0.42], fan: 0.1, th: [0.78, -0.3] },
  reach: { f: [-0.22, 0.24, 0.2], fan: 0.1, th: [0.9, -0.45] },
  pinch: { f: [0.62, 0.72, 0.42], fan: 0.16, th: [0.8, -0.4] },
  cup: { f: [0.3, 0.82, 0.62], fan: 0.05, th: [1.0, -0.4] },
  point: { f: [0.02, 0.06, 0.04], fan: 0, th: [0.86, 0.1], each: { 1: [1.25, 1.5, 0.9], 2: [1.3, 1.5, 0.9], 3: [1.35, 1.5, 0.9] } },
  closed: { f: [1.2, 1.5, 0.95], fan: 0.04, th: [0.72, 0.34] },
};
const listed = (pose) => (typeof pose === 'string' ? POSES[pose] : pose);
const bends = (pose, i) => pose.each?.[i] ?? pose.f.map((bend, k) => bend + i * pose.fan * (k === 0 ? 1 : 0.5));
/** A gesture on the way from one to another: blend('hover', 'cup', 0..1) */
export function blend(from, to, share) {
  const [a, b] = [listed(from), listed(to)];
  const each = Object.fromEntries([0, 1, 2, 3].map((i) => [i, bends(a, i).map((bend, k) => mix(bend, bends(b, i)[k], share))]));
  return { f: each[0], fan: 0, th: a.th.map((angle, k) => mix(angle, b.th[k], share)), each };
}

// ── one finger, one chain of bones ──
/** Joints of a chain that starts at `base` and bends by `angles` */
export const jointsOf = (base, direction, angles, lengths) => {
  const spots = [base];
  let angle = direction;
  angles.forEach((bend, i) => {
    angle += bend;
    spots.push(towards(spots[i], angle, lengths[i]));
  });
  return spots;
};
/** A material in the shade of whatever lies before it, dim 0..1 */
const shaded = (material, dim) => (dim ? between(material, matter(material.dark, material.ground, material.dark, material.ground), dim) : material);

/** The shell round one bone from a to b: cut straight at the joints, so that the dark inside shows between two of them. The last one of a finger ends round. */
export function bone(a, b, ra, rb, last) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const start = Math.min(0.34 * ra, 0.3 * length);
  const end = last ? length + 0.62 * rb : length - Math.min(0.34 * rb, 0.3 * length);
  const middle = (start + end) / 2;
  const cut = [[start + 0.12 * ra, ra * 0.97, 1], [start, 0], [start + 0.12 * ra, -ra * 0.97, 1], [middle, -(ra + rb) * 0.52]];
  const far = last
    ? [[end - rb, -rb * 1.02], [end - 0.12 * rb, -rb * 0.62], [end + 0.12 * rb, 0], [end - 0.12 * rb, rb * 0.62], [end - rb, rb * 1.02]]
    : [[end - 0.1 * rb, -rb, 1], [end + 0.14 * rb, 0], [end - 0.1 * rb, rb, 1]];
  return put(even([...cut, ...far, [middle, (ra + rb) * 0.52]], 44, 0.5), a, Math.atan2(b[1] - a[1], b[0] - a[0]));
}

/** Skin: one soft shape. Shell: a plate per bone with dark joints between them. dim 0..1 = in the shade of the fingers before it */
function finger(ctx, joints, radii, who, lamp, { dim = 0, glow = 0, light } = {}) {
  if (who.skin) {
    part(ctx, limb(joints, radii, 40), shaded(who.skin, dim), lamp, { edge: 0.1, ...light });
    return;
  }
  const inside = [...joints.slice(0, -1), along(...joints.slice(-2), 0.4)];
  part(ctx, limb(inside, radii.map((radius) => radius * 0.8), 24), shaded(who.joint, dim), lamp, { edge: 0.2 });
  joints.slice(1).forEach((end, i) => {
    const outline = bone(joints[i], end, radii[i], radii[i + 1], i === joints.length - 2);
    part(ctx, outline, shaded(who.shell, dim), lamp, light, ...lamplight(outline, glow));
  });
}
/** The machine's own light inside its shell, 0..1 */
export const lamplight = (outline, glow) => {
  if (!glow) return [];
  const xs = outline.map(([x]) => x);
  const ys = outline.map(([, y]) => y);
  const [x, y] = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
  const radius = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  return [orb(x, y, radius * 1.15, P.c1, glow), orb(x, y, radius * 0.75, P.c0, glow)];
};
/** A dark ball in a joint with a small light on it */
const knuckle = (ctx, who, lamp, at, radius) => part(ctx, oval(at, radius), who.joint, lamp, { edge: 0.3 });

/** What comes out behind the wrist, which lies in the origin: a sleeve with a cuff, or a forearm with a dark ring */
function forearm(ctx, who, lamp, length, [narrow, wide], light) {
  if (who.skin) {
    part(ctx, plankOf(-34, 14, 21), who.skin, lamp, light, sh(-20, 0, 12, 0, who.skin.dark, 0.9));
    const sleeve = even([[-length, -wide, 1], [-length * 0.62, -wide * 0.94], [-56, -narrow - 2], [-13, -narrow, 1], [-9, 0], [-13, narrow, 1], [-60, narrow + 6], [-length * 0.6, wide * 1.04], [-length, wide, 1]], 90, 0.5);
    part(ctx, sleeve, who.sleeve, lamp, { edge: 0.08, ...light }, sh(-9, 0, -30, 0, who.sleeve.lit, 0.5));
    form(ctx, (c) => c.ellipse(-12, 0, 5, narrow * 0.98, 0, 0, 7), who.sleeve.dark);
    return;
  }
  part(ctx, plankOf(-30, 12, 20), who.joint, lamp, { edge: 0.2 });
  const shell = even([[-length, -wide, 1], [-length * 0.6, -wide * 1.02], [-52, -narrow - 1], [-20, -narrow + 5, 1], [-20, narrow - 5, 1], [-52, narrow + 3], [-length * 0.6, wide * 1.02], [-length, wide, 1]], 90, 0.5);
  part(ctx, shell, who.shell, lamp, { edge: 0.08, ...light });
}
const plankOf = (from, to, half) => [[from, -half], [to, -half], [to, half], [from, half]];

// ── from the side ──
const PALM_S = [[-6, -21], [30, -30], [72, -33], [100, -26], [114, -8], [108, 10], [84, 24], [46, 32], [14, 30], [-6, 21]];
const FINGERS_S = [
  { base: [98, -9], lengths: [50, 31, 25], radii: [16.5, 14, 12.2, 9.4] },
  { base: [100, -12], lengths: [54, 34, 27], radii: [16, 14, 12.2, 9.4] },
  { base: [97, -11], lengths: [50, 32, 25], radii: [15.4, 13.2, 11.6, 9] },
  { base: [90, -7], lengths: [42, 25, 22], radii: [14, 11.8, 10.4, 8] },
];
const THUMB_S = { base: [26, 10], lengths: [46, 34], radii: [20, 14.4, 10.6] };

/**
 * A hand from the side, thumb towards us, back of the hand up. x, y = wrist, size = px per unit (1 → palm 100 px long), angle = where the fingers point, flip mirrors it left to right.
 * who = YOURS | SHELL.flame | … · pose = name from POSES or a blend() · lamp = [x, y] in the same picture as x and y
 * arm = length of the sleeve or forearm behind the wrist (0 = none), armR = its half width at the wrist and at the far end · glow 0..1 = the machine's light in the hand ·
 * inside(ctx) = what the hand holds, drawn between fingers and thumb, in units of the hand
 */
export function handS(ctx, x, y, size, { who = SHELL.flame, pose = 'rest', angle = 0, flip = false, lamp: picture = [960, -400], arm = 150, armR = [33, 46], glow = 0, inside = null, light } = {}) {
  const gesture = listed(pose);
  const lamp = lampFor(picture, x, y, size, angle, flip);
  scaled(ctx, x, y, size, (c) => {
    if (glow) halo(c, 90, 10, 210, P.c1, 0.55 * glow, { grain: 0.2 });
    const joints = (i) => jointsOf(FINGERS_S[i].base, 0, bends(gesture, i), FINGERS_S[i].lengths);
    [3, 2, 1].forEach((i) => finger(c, joints(i), FINGERS_S[i].radii, who, lamp, { dim: i * 0.22, glow, light }));
    if (arm) forearm(c, who, lamp, arm, armR, light);
    const palm = even(PALM_S, 80);
    if (who.skin) { // palm and index finger are one piece of skin
      const index = limb(joints(0), FINGERS_S[0].radii, 40);
      form(c, (q) => { trace(q, palm); trace(q, index); }, who.skin.ground, ...lightOn(palm, who.skin, lamp, { edge: 0.08, ...light }));
      form(c, index, null, ...fadeIn(lightOn(index, who.skin, lamp, { edge: 0.1, ...light }), joints(0)[0], joints(0)[1]));
    } else {
      part(c, palm, who.shell, lamp, { edge: 0.08, ...light }, ...lamplight(palm, glow));
      finger(c, joints(0), FINGERS_S[0].radii, who, lamp, { glow, light });
    }
    inside?.(c);
    finger(c, jointsOf(THUMB_S.base, 0, gesture.th, THUMB_S.lengths), THUMB_S.radii, who, lamp, { glow, light });
  }, angle, flip);
}
/** Shading steps that begin only beyond a joint, so that no seam shows where a finger grows out of the palm */
const fadeIn = (steps, [ax, ay], [bx, by]) => [(c) => {
  const direction = Math.atan2(by - ay, bx - ax);
  c.beginPath();
  c.save();
  c.translate(ax, ay);
  c.rotate(direction);
  c.rect(14, -400, 800, 800);
  c.restore();
  c.clip();
}, ...steps];

// ── from above ──
const PALM_T = [[-6, -25], [20, -39], [58, -47], [96, -47], [114, -24], [113, 18], [98, 43], [58, 47], [20, 38], [-6, 25]];
const FINGERS_T = [
  { base: [101, -33], lengths: [46, 29, 24], radii: [14, 12.6, 11.4, 9], lean: -0.13 },
  { base: [109, -11], lengths: [51, 33, 26], radii: [14, 12.6, 11.4, 9], lean: -0.04 },
  { base: [107, 12], lengths: [47, 30, 25], radii: [13.6, 12.2, 11, 8.7], lean: 0.05 },
  { base: [95, 33], lengths: [36, 24, 21], radii: [12.2, 10.8, 9.6, 7.7], lean: 0.16 },
];
const THUMB_T = { base: [24, -30], lengths: [50, 36], radii: [19, 15, 11.4] };
// c = how far index, middle, ring and little finger are bent away from us (0 flat … 1 tips under the hand), spread = how far they stand apart, th = angle of the thumb and bend of its tip
export const TOPS = {
  open: { c: [0.08, 0.05, 0.08, 0.12], spread: 1.9, th: [-0.98, 0.42] },
  rest: { c: [0.34, 0.36, 0.4, 0.46], spread: 1, th: [-0.72, 0.34] },
  flat: { c: [0, 0, 0, 0], spread: 0.3, th: [-0.5, 0.36] },
  grab: { c: [0.78, 0.76, 0.78, 0.84], spread: 0.9, th: [-0.42, 0.3] },
  hook: { c: [0.62, 0.62, 0.64, 0.68], spread: 0.35, th: [-0.3, 0.2] },
  point: { c: [0.02, 0.98, 1, 1], spread: 0.6, th: [-0.3, 0.5] },
  pinch: { c: [0.6, 0.82, 0.88, 0.92], spread: 0.6, th: [-0.5, 0.42] },
};
const listedTop = (pose) => (typeof pose === 'string' ? TOPS[pose] : pose);
/** The same for the view from above: blendTop('open', 'grab', 0..1) */
export function blendTop(from, to, share) {
  const [a, b] = [listedTop(from), listedTop(to)];
  return { c: a.c.map((bend, i) => mix(bend, b.c[i], share)), spread: mix(a.spread, b.spread, share), th: a.th.map((angle, i) => mix(angle, b.th[i], share)) };
}
const BENDS = [0.55, 1.35, 1.1]; // how much of the curl every joint takes, in radians at c = 1
/** A finger that bends away from us looks shorter */
const foreshortened = ({ base, lengths, lean }, curl, spread) => {
  let bend = 0;
  return jointsOf(base, lean * spread, [0, 0, 0], lengths.map((length, i) => {
    bend += BENDS[i] * curl;
    return length * Math.max(0.2, Math.cos(Math.min(bend, 1.5)));
  }));
};

/**
 * A hand from above, back of the hand towards us, thumb on the upper side when the fingers point right. mirror = the other hand (thumb on the lower side).
 * pose = name from TOPS or a blendTop() · palm = we look into the open hand instead · everything else as in handS
 */
export function handT(ctx, x, y, size, { who = SHELL.flame, pose = 'rest', angle = 0, mirror = false, palm = false, lamp: picture = [960, -400], arm = 150, armR = [33, 46], glow = 0, light, inside = null } = {}) {
  const gesture = listedTop(pose);
  const [turned, flip] = mirror ? [angle + Math.PI, true] : [angle, false];
  const lamp = lampFor(picture, x, y, size, turned, flip);
  scaled(ctx, x, y, size, (c) => {
    if (glow) halo(c, 90, 0, 220, P.c1, 0.55 * glow, { grain: 0.2 });
    const thumb = () => {
      const joints = jointsOf(THUMB_T.base, 0, gesture.th, THUMB_T.lengths);
      finger(c, joints, THUMB_T.radii, who, lamp, { glow, light });
      if (who.skin && !palm) nail(c, who, joints, THUMB_T.radii);
    };
    const digits = () => FINGERS_T.forEach((digit, i) => {
      const joints = foreshortened(digit, gesture.c[i], gesture.spread);
      const root = who.skin ? [towards(joints[0], digit.lean * gesture.spread * 0.5 + Math.PI, 16), ...joints.slice(1)] : joints;
      finger(c, root, digit.radii, who, lamp, { glow, light });
      const depth = clamp(gesture.c[i] * 1.2 - 0.25); // tips that bend away lie in the shade of the hand
      if (depth) form(c, limb(joints, digit.radii, 30), null, sh(...joints[3], ...joints[1], (who.skin ?? who.shell).dark, 0.8 * depth));
      if (who.skin && !palm && gesture.c[i] < 0.5) nail(c, who, joints, digit.radii);
    });
    if (!palm) thumb();
    if (arm) forearm(c, who, lamp, arm, armR, light);
    const body = who.skin ?? who.shell;
    const back = even(PALM_T, 90);
    if (who.shell) digits();
    part(c, back, body, lamp, { edge: who.skin ? 0 : 0.08, ...light }, ...lamplight(back, who.skin ? 0 : glow));
    if (who.skin) digits();
    if (palm) {
      // the cushions inside an open hand
      form(c, back, null, orb(66, 6, 40, body.dark, 0.34), sh(40, -52, 58, -8, body.lit, 0.28));
      thumb();
    } else if (who.shell) FINGERS_T.forEach(({ base: [bx, by] }) => knuckle(c, who, lamp, [bx - 3, by], 10));
    inside?.(c);
  }, turned, flip);
}
/** A finger nail, a little lighter than the skin */
function nail(ctx, who, joints, radii) {
  const [from, to] = joints.slice(-2);
  const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const radius = radii.at(-1);
  form(ctx, oval(along(from, to, 0.86), radius * 0.92, radius * 0.62, angle), who.skin.lit, sh(...towards(to, angle, radius), ...from, '#fff0d8', 0.5));
}
