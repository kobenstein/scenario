// The robots of this film: one family, from the size of a hand to the size of a house. Cream shell, dark joints, a dark visor with one round lens and on each side of the head a disc.
// The disc is the mind (cyan while it thinks), the hands stay dark until the very end. No nose, no mouth, no light in the chest.
// Units: 1000 = height of the robot, origin on the floor between the feet, y up is negative, the side view faces right.
import { clamp, even, form, halo, mix, mixHex, morph, orb, P, s2, scaled, sh, spline, trace } from '../../../../bausatz/index.mjs';
import { handS, handT, SHELL } from './hands.mjs';
import { along, between, capsule, elbow, lampFor, matter, oval, part, plank, put, spotOf, towards } from './matter.mjs';

// ── the disc: the mind ──
const CYAN = matter(P.c2, P.c0, P.c4, '#ffffff');
/**
 * The disc on its own: a dark rim, one ring, a dark middle and three lugs, because it fits into every mount. r = radius of the ring in px.
 * on 0..1 = how much it thinks · turn = rotation · squeeze = width against height when we see it from the side · shell = colour of the ring while it is dark · light = colours of the light (a human light is golden)
 */
export function mindDisc(ctx, x, y, r, { on = 1, turn = 0, squeeze = 1, lamp = [960, -600], who = SHELL.moon, glow = true, light = CYAN, rim = true } = {}) {
  if (on > 0 && glow) halo(ctx, x, y, r * (1.7 + 1.4 * squeeze), light.ground, 0.62 * on, { grain: 0.2 });
  const near = lampFor(lamp, x, y, r / 100);
  scaled(ctx, x, y, r / 100, (c) => {
    const ring = (radius) => oval([0, 0], radius * squeeze, radius, 0, 72);
    if (rim) part(c, ring(113), who.joint, near, { edge: 0.05, wrap: 0.2 });
    const shell = between(who.shell, light, on);
    part(c, ring(100), shell, near, { edge: 0.05 * (1 - on), wrap: 0.34, s: 1 - 0.5 * on, shade: 1 - 0.75 * on }, on > 0 && orb(0, 0, 104, light.lit, 0.85 * on, 0.8));
    for (let i = 0; i < 3; i++) { // the lugs of the mount
      const angle = turn - Math.PI / 2 + (i * 2 * Math.PI) / 3;
      form(c, plank(-9, -103, 18, 17, 3).map(([px, py]) => [(px * Math.cos(angle + Math.PI / 2) - py * Math.sin(angle + Math.PI / 2)) * squeeze, px * Math.sin(angle + Math.PI / 2) + py * Math.cos(angle + Math.PI / 2)]), who.joint.ground);
    }
    part(c, ring(56), between(who.joint, matter('#0a3a5c', '#1f7fa6', '#041a34', '#7fe0f2'), on), near, { wrap: 0.3, edge: 0.05, s: 0.8 }, on > 0 && orb(0, 0, 60, light.ground, 0.4 * on, 0.7));
  });
}

// ── the head ──
const N = 120;
const side = {
  head: even([[-8, -108], [44, -94], [80, -52], [92, -4], [86, 40], [68, 80], [36, 108], [2, 104], [-36, 78], [-62, 44], [-90, 0], [-80, -58], [-48, -94]], N),
  visor: even([[34, -52, 1], [88, -28, 1], [92, 2], [85, 42], [67, 81], [36, 107, 1], [30, 64], [30, 4]], N),
  cap: even([[-8, -108, 1], [44, -94], [80, -52], [89, -26, 1], [34, -54, 1], [24, -86]], N),
  lens: [66, 22, 13, 18, 0.24],
};
const front = {
  head: even([[0, -108], [48, -96], [78, -52], [80, 0], [66, 54], [34, 96], [0, 106], [-34, 96], [-66, 54], [-80, 0], [-78, -52], [-48, -96]], N),
  visor: even([[0, -34], [46, -30], [66, -12], [64, 26], [46, 66], [20, 86], [0, 89], [-20, 86], [-46, 66], [-64, 26], [-66, -12], [-46, -30]], N),
  cap: even([[0, -108], [48, -96], [76, -54], [68, -8, 1], [48, -32], [0, -37], [-48, -32], [-68, -8, 1], [-76, -54], [-48, -96]], N),
  lens: [0, 22, 17, 19, 0],
};
/**
 * The head. Origin = its centre, 100 units = its radius, size = px per unit. turn = where it looks: 1 to the right, 0 at us, −1 to the left, and everything between. back = we see it from behind (turn 0).
 * angle = bowed or tilted · eye 0..1 = how bright the lens is · mind 0..1 = the disc, mindLight = its light · disc false = only the empty mounts are there · who = SHELL.flame … · detail 1 = he fills the picture: seams, screws and the rings of the lens show
 */
export function head(ctx, x, y, size, { turn = 1, back = false, who = SHELL.flame, lamp = [960, -600], angle = 0, eye = 1, mind = 0, disc = true, mindLight = CYAN, detail = 0, light } = {}) {
  const flip = turn < 0;
  const near = lampFor(lamp, x, y, size, angle, flip);
  const share = Math.sin((clamp(Math.abs(turn)) * Math.PI) / 2);
  const parts = { who, lamp: near, on: mind, light: mindLight };
  scaled(ctx, x, y, size, (c) => {
    const ear = (ax, squeeze) => (disc ? mindDisc(c, ax, -2 * share, 40, { ...parts, squeeze }) : emptyMount(c, who, near, [ax, -2 * share], 45, squeeze));
    const hidden = 1 - share; // the ear on the far side goes behind the head
    if (hidden > 0.04) ear(82 - 10 * share, 0.24 * hidden);
    // the ear on the near side travels from the rim of the head to its middle and comes in front of it on the way
    const nearEar = () => ear(mix(-82, -20, share), 0.24 + 0.76 * share);
    const inFront = back ? 0 : clamp((share - 0.04) / 0.24);
    if (inFront < 1) nearEar();
    part(c, morph(front.head, side.head, share), who.shell, near, { edge: 0.05, wrap: 0.34, ...light });
    if (back) {
      form(c, even([[-34, 62], [0, 56], [34, 62], [26, 100], [0, 106], [-26, 100]], 50), who.joint.ground);
      return;
    }
    part(c, morph(front.cap, side.cap, share), brighter(who.shell), near, { edge: 0.06, wrap: 0.6, dark: 0.3, shade: 0.6, ...light }); // the plate over the forehead
    part(c, morph(front.visor, side.visor, share), who.joint, near, { edge: 0.05, wrap: 0.3, s: 0.8 }, eye > 0 && orb(mix(front.lens[0], side.lens[0], share), 22, 70, P.g4, 0.4 * eye));
    const eyeAt = front.lens.map((value, i) => mix(value, side.lens[i], share));
    if (detail) details(c, who, share, eyeAt, eye, near, light);
    lens(c, eyeAt, eye);
    if (inFront > 0) {
      c.save();
      c.globalAlpha *= inFront;
      nearEar();
      c.restore();
    }
  }, angle, flip);
}
const brighter = (shell) => between(shell, matter(shell.lit, shell.hot, shell.ground, shell.hot), 0.3);
/** What only shows when the head fills the picture: the seams of the shell, the screws round the disc, the rings and blades of the lens */
function details(ctx, who, share, [x, y, rx, ry, angle], eye, near, light) {
  const seams = [[[-60, 43], [-42, 46], [-12, 54], [14, 74], [28, 104]], [[-48, -94], [-42, -70], [-34, -52]], [[24, -86], [10, -66], [2, -46]]];
  ctx.save();
  ctx.lineCap = 'round';
  ctx.globalAlpha *= share;
  for (const points of seams) for (const [colour, width, shift] of [[who.shell.dark, 1.5, 0], [who.shell.hot, 0.5, 1]]) {
    ctx.strokeStyle = colour;
    ctx.lineWidth = width;
    ctx.beginPath();
    trace(ctx, spline(points.map(([px, py]) => [px + shift, py + shift * 0.6]), 30), false);
    ctx.stroke();
  }
  ctx.restore();
  for (let i = 0; i < 6; i++) {
    const angle = 0.52 + (i * Math.PI) / 3;
    part(ctx, oval([-20 + Math.cos(angle) * 51, -2 + Math.sin(angle) * 51], 1.7), who.joint, near);
  }
  // the lens: a mount, a bright rim, six blades round the opening
  part(ctx, oval([x, y], rx + 11, ry + 13, angle), between(who.joint, who.shell, 0.18), near, { edge: 0.12 });
  part(ctx, oval([x, y], rx + 7, ry + 9, angle), who.joint, near, { edge: 0.06 });
  part(ctx, oval([x, y], rx + 4, ry + 5.5, angle), between(who.shell, matter(P.g3, P.g1, P.g5, '#ffffff'), eye), near, { edge: 0.1, ...light });
}
/** The golden lens [x, y, rx, ry, angle]. eye 0 = a dark pupil you can just make out */
function lens(ctx, [x, y, rx, ry, angle], eye) {
  if (eye > 0.02) halo(ctx, x, y, ry * 4, P.g2, 0.75 * eye, { grain: 0.2 });
  form(ctx, oval([x, y], rx + 3.5, ry + 3.5, angle), '#0a0c26');
  form(ctx, oval([x, y], rx, ry, angle), mixHex('#2a2650', P.g1, Math.round(eye * 16) / 16), eye > 0 && orb(x, y, ry * 0.95, P.g0, eye, 1.4));
}
function emptyMount(ctx, who, lamp, at, r, squeeze = 1) {
  part(ctx, oval(at, r * squeeze, r), who.joint, lamp, { edge: 0.05 });
  form(ctx, oval(at, r * 0.78 * squeeze, r * 0.78), '#060820', sh(at[0], at[1] + r, at[0], at[1], who.joint.lit, 0.25));
}

// ── limbs, shared by all views ──
export const UPPER_ARM = 178;
export const FOREARM = 176;
const [THIGH, SHIN] = [214, 200];
/** A shell between two joints, cut straight at both ends: from share a to share b of the way */
export function casing(from, to, a, b, ra, rb) {
  const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const [start, end] = [a * length, b * length];
  const middle = mix(start, end, 0.42);
  const belly = mix(ra, rb, 0.3) * 1.03;
  const points = [[start, -ra * 0.86], [start + 0.16 * ra, -ra], [middle, -belly], [end, -rb, 1], [end, rb, 1], [middle, belly], [start + 0.16 * ra, ra], [start, ra * 0.86]];
  return put(even(points, 60, 0.5), from, Math.atan2(to[1] - from[1], to[0] - from[0]));
}
/** A round joint: dark ring, shell inside */
export function joint(ctx, at, r, who, lamp, light, inner = 0.7) {
  part(ctx, oval(at, r), who.joint, lamp, { edge: 0.1 });
  part(ctx, oval(at, r * inner), who.shell, lamp, { edge: 0.1, ...light });
}
const LIVE = matter('#2fa6ca', P.c0, '#0e4f7e', '#ffffff');
/** The light of the mind on its way down an arm: it shows in the dark joints, one after the other. at = when it reaches this joint, 0..1 */
export const lit = (who, flow, at) => (flow > at ? { ...who, joint: between(who.joint, LIVE, clamp((flow - at) / 0.16)) } : who);
const spark = (ctx, [x, y], r, flow, at) => flow > at && halo(ctx, x, y, r * 3.4, P.c1, 0.5 * clamp((flow - at) / 0.16), { grain: 0.2 });
/**
 * An arm from shoulder to `target`. spec = { bend, pose, angle, inside, front } as in robotS. mirror = thumb on the other side of the hand. flow = light from the disc on its way into the fingers.
 * upper, fore = lengths, thick = how heavy it is, palm = size of the hand, over = outline of the body it lies on (it casts a soft shade there). Returns { hand, elbow, wrist }: hand is the middle of the palm.
 */
export function arm(ctx, from, target, spec, { who, lamp, light, glow = 0, flow = 0, mirror = false, upper = UPPER_ARM, fore = FOREARM, thick = 1, palm = 0.58, over = null }) {
  const bow = elbow(from, target, upper, fore, spec?.bend ?? -1);
  const end = towards(bow, Math.atan2(target[1] - bow[1], target[0] - bow[0]), fore);
  if (over) form(ctx, over, null, (c) => [[from, bow, 40], [bow, end, 32]].forEach(([a, b, r]) => softShade(c, a, b, r * thick, 30 * thick, who.shell.dark)));
  const direction = spec?.angle ?? Math.atan2(end[1] - bow[1], end[0] - bow[0]);
  const shine = { edge: 0.1, wrap: 0.38, ...light };
  const [shoulderLit, elbowLit, wristLit, handLit] = [0.16, 0.38, 0.58, 0.74].map((at) => lit(who, flow, at));
  part(ctx, capsule(from, bow, 34 * thick, 26 * thick), elbowLit.joint, lamp);
  part(ctx, casing(from, bow, 0.16, 0.86, 41 * thick, 33 * thick), who.shell, lamp, shine);
  spark(ctx, from, 52 * thick, flow, 0.16);
  part(ctx, oval(from, 52 * thick), shoulderLit.joint, lamp, { edge: 0.08 });
  part(ctx, oval(from, 39 * thick), who.shell, lamp, shine);
  const wrist = along(bow, end, 0.94);
  handS(ctx, ...wrist, palm, { who: handLit, pose: spec?.pose ?? 'rest', angle: mirror ? direction - Math.PI : direction, flip: mirror, lamp, arm: 0, glow, inside: spec?.inside, light });
  spark(ctx, wrist, 34 * thick, flow, 0.58);
  part(ctx, capsule(bow, wrist, 24 * thick, 17 * thick), wristLit.joint, lamp);
  part(ctx, casing(bow, wrist, 0.1, 0.9, 35 * thick, 23 * thick), who.shell, lamp, shine);
  spark(ctx, bow, 40 * thick, flow, 0.38);
  part(ctx, oval(bow, 33 * thick), elbowLit.joint, lamp, { edge: 0.12 });
  spec?.front?.(ctx, wrist, direction);
  return { elbow: bow, wrist, hand: towards(wrist, direction, 100 * palm) };
}
/** The shade a limb casts on the body right behind it: strongest at its edge, gone after `reach` */
function softShade(ctx, a, b, r, reach, colour) {
  const along = Math.atan2(b[1] - a[1], b[0] - a[0]);
  for (const sign of [-1, 1]) {
    const aside = (point, distance) => towards(point, along + (sign * Math.PI) / 2, distance);
    const [start, end] = [towards(a, along, -r), towards(b, along, r)];
    form(ctx, [start, end, aside(end, r + reach), aside(start, r + reach)], null, sh(...aside(a, r * 0.85), ...aside(a, r + reach), colour, 0.7));
  }
}
/** A leg from the hip to the ankle. foot = outline of the shoe round the ankle */
function leg(ctx, hip, ankle, foot, bend, { who, lamp, light }) {
  const knee = elbow(hip, ankle, THIGH, SHIN, bend);
  const lit = { edge: 0.08, wrap: 0.36, ...light };
  part(ctx, capsule(along(hip, knee, 0.06), knee, 40, 30), who.joint, lamp);
  part(ctx, casing(hip, knee, 0.2, 0.84, 50, 38), who.shell, lamp, lit);
  part(ctx, casing(knee, ankle, 0.14, 0.92, 38, 27), who.shell, lamp, lit);
  joint(ctx, knee, 36, who, lamp, light, 0.67);
  part(ctx, oval(ankle, 22), who.joint, lamp);
  part(ctx, foot, who.shell, lamp, lit);
}
/** The far side of a body lies in shade */
const shades = new Map();
export function shadeOf(who) {
  if (!shades.has(who)) {
    const darker = (material) => between(material, matter(material.dark, material.ground, material.dark, material.ground), 0.6);
    shades.set(who, { shell: darker(who.shell), joint: darker(who.joint) });
  }
  return shades.get(who);
}

// ── walking ──
/** Distance the robot moves in one full cycle of ph (two steps), as a share of its height: ph = distance / (ROBOT_STRIDE * h) */
export const ROBOT_STRIDE = 0.56;
const STANCE = 0.6; // share of a cycle that a foot stands on the floor
/** Where the foot is during a cycle: on the floor it moves backwards at walking speed, then it swings forward. */
function footAt(phase, amp) {
  const reach = (STANCE * ROBOT_STRIDE * 1000) / 2;
  const p = ((phase % 1) + 1) % 1;
  if (p < STANCE) return { x: amp * reach * (1 - (2 * p) / STANCE), lift: 0, toe: 0 };
  const swing = (p - STANCE) / (1 - STANCE);
  return { x: amp * reach * (2 * s2(swing) - 1), lift: amp * 58 * Math.sin(Math.PI * swing), toe: amp * 0.42 * Math.sin(2 * Math.PI * swing) * (swing < 0.5 ? 1 : 0.5) };
}

// ── from the side ──
const HIP = [-4, -452];
const SHOULDER = [-10, -738];
const TORSO_S = even([[-40, -812], [22, -806], [66, -778], [98, -716], [98, -646], [76, -580], [56, -540, 1], [-54, -540, 1], [-76, -600], [-96, -676], [-86, -762]], 110);
const PELVIS_S = even([[-52, -528, 1], [54, -528, 1], [60, -480], [44, -424], [4, -408], [-42, -420], [-62, -476]], 80);
const FOOT_S = even([[-40, 30], [-34, 0], [2, -18], [34, -8], [84, 14], [90, 30, 1], [90, 44, 1], [-44, 44, 1]], 60);
const APRON_S = even([[34, -720, 1], [104, -716, 1], [106, -640], [84, -560], [92, -470], [108, -350, 1], [-14, -338, 1], [-2, -470], [8, -560]], 90, 0.4);
export const clothOf = (colour) => (typeof colour === 'string' ? matter(colour, mixHex(colour, '#fff0d0', 0.45), mixHex(colour, '#0b0d2c', 0.55), mixHex(colour, '#fff6e0', 0.7)) : colour);

/**
 * A robot from the side, facing right (flip: left). x, y = floor between his feet, h = height in px.
 * who = SHELL.flame | day | moon | hall · lamp = [x, y] in the picture
 * ph = walking (distance / (ROBOT_STRIDE * h)), amp 0..1 = how much he walks · bow = leaning forward in radians · nod = head down (+) or up (−) ·
 * look 1 = straight ahead, 0 = at us, −1 = back over the shoulder · sit 0..1 · crouch 0..1 = knees bent
 * near, far = his two arms: { to: [x, y] in body units as if he stood straight (e.g. [260, -560]), bend: 1 | -1, pose, angle: where the hand points, inside(ctx) = what it holds, in hand units, front(ctx, wrist, angle), mirror } or null = hanging
 * eye, mind, glow 0..1 = lens, disc, light in the hands · flow 0..1 = the light on its way from the disc into the fingers · disc false = the empty mount · apron = colour · dressed(ctx, upper) = more clothes, upper() turns points with the body
 * Returns { hand, farHand, head, ear, eye, shoulder } as spots in the picture.
 */
export function robotS(ctx, x, y, h, { who = SHELL.day, lamp = [960, -600], flip = false, ph = 0, amp = 0, bow = 0, nod = 0, look = 1, sit = 0, crouch = 0, near = null, far = null, eye = 1, mind = 0, glow = 0, flow = 0, disc = true, mindLight = CYAN, apron = null, dressed = null, light } = {}) {
  const size = h / 1000;
  const here = { who, lamp: lampFor(lamp, x, y, size, 0, flip), light, glow, flow };
  const there = { ...here, who: shadeOf(who) };
  const [step, otherStep] = [footAt(ph, amp), footAt(ph + 0.5, amp)];
  const sunk = amp * (6 + 9 * Math.cos(4 * Math.PI * (ph - 0.05))) + 128 * crouch + 178 * sit;
  const hip = [HIP[0] - 30 * crouch, HIP[1] + sunk];
  const lean = bow + 0.05 * amp;
  const upper = (points) => put(points.map(([px, py]) => [px - HIP[0], py - HIP[1]]), hip, lean); // everything above the hip turns round it
  const up = (point) => upper([point])[0];
  const shoulder = up(SHOULDER);
  const headAt = up([10 + 20 * nod, -902 + 14 * Math.max(0, nod)]);
  const onHead = (px, py) => put([[px * 0.92, py * 0.92]], headAt, lean + nod)[0];
  const spots = { shoulder, head: headAt, ear: onHead(-20, -2), eye: onHead(66, 22) };

  const reachOut = (c, spec, from, sign, look3d) => {
    const swing = sign * 0.42 * amp * Math.sin(2 * Math.PI * ph + 0.35);
    const hanging = towards(from, Math.PI / 2 - 0.06 - lean * 0.4 + swing, UPPER_ARM + FOREARM - 14);
    return arm(c, from, spec ? up(spec.to) : hanging, spec, { ...look3d, mirror: spec?.mirror ?? !spec, over: sign < 0 ? upper(TORSO_S) : null });
  };
  const stand = (c, foot, look3d) => {
    const ankle = [mix(foot.x - 2, 168, sit), -44 - foot.lift];
    leg(c, hip, ankle, put(FOOT_S, ankle, foot.toe), 1, look3d);
  };

  scaled(ctx, x, y, size, (c) => {
    spots.farHand = reachOut(c, far, [shoulder[0] + 18, shoulder[1] + 4], 1, there).hand;
    stand(c, otherStep, there);
    stand(c, step, here);
    part(c, upper(PELVIS_S), who.shell, here.lamp, { edge: 0.06, ...light });
    part(c, upper(plank(-54, -566, 112, 46, 14)), who.joint, here.lamp, { edge: 0.06 });
    part(c, capsule(up([-14, -800]), up([4 + 14 * nod, -846]), 26, 22), lit(who, flow, 0.02).joint, here.lamp);
    part(c, upper(TORSO_S), who.shell, here.lamp, { edge: 0.06, wrap: 0.34, ...light });
    if (apron) part(c, upper(APRON_S), clothOf(apron), here.lamp, { edge: 0.04, wrap: 0.3 });
    dressed?.(c, upper);
    joint(c, hip, 38, who, here.lamp, light);
    head(c, ...headAt, 0.92, { who, lamp: here.lamp, turn: look, angle: lean + nod, eye, mind, disc, mindLight, light });
    spots.hand = reachOut(c, near, shoulder, -1, here).hand;
  }, 0, flip);
  return Object.fromEntries(Object.entries(spots).map(([name, at]) => [name, spotOf(at, x, y, size, 0, flip)]));
}

// ── from the front and from behind ──
const TORSO_F = even([[-60, -812], [0, -820], [60, -812], [112, -776], [118, -700], [96, -610], [70, -540, 1], [-70, -540, 1], [-96, -610], [-118, -700], [-112, -776]], 110);
const PELVIS_F = even([[-72, -528, 1], [72, -528, 1], [84, -470], [60, -420], [0, -402], [-60, -420], [-84, -470]], 80);
const FOOT_F = even([[-34, 30], [-30, -4], [0, -20], [30, -4], [34, 30], [36, 44, 1], [-36, 44, 1]], 50);
const APRON_F = even([[-52, -730, 1], [52, -730, 1], [66, -640], [92, -560], [100, -470], [106, -330, 1], [-106, -330, 1], [-100, -470], [-92, -560], [-66, -640]], 90, 0.4);
/**
 * A robot from the front, or from behind with back. left and right = his arms as we see them (left on the left side of the picture), as in robotS. ph and amp = walking on the spot of the camera.
 * lean = tilted to one side in radians · turn = where the head looks, −1 … 1 · nod in units down (+) · apron, eye, mind, glow, disc … as in robotS. Returns { left, right, head, eye, shoulders } as spots in the picture.
 */
export function robotF(ctx, x, y, h, { who = SHELL.day, lamp = [960, -600], back = false, ph = 0, amp = 0, lean = 0, turn = 0, tilt = 0, nod = 0, crouch = 0, left = null, right = null, eye = 1, mind = 0, glow = 0, flow = 0, disc = true, mindLight = CYAN, apron = null, dressed = null, light } = {}) {
  const size = h / 1000;
  const near = lampFor(lamp, x, y, size);
  const here = { who, lamp: near, light, glow, flow };
  const hipY = -452 + 120 * crouch;
  const upper = (points) => put(points.map(([px, py]) => [px, py + 452]), [0, hipY], lean);
  const up = (point) => upper([point])[0];
  const headAt = up([0, -902 + nod]);
  const spots = { head: headAt, eye: put([[turn * 60, 20]], headAt, lean + tilt)[0] };
  scaled(ctx, x, y, size, (c) => {
    [-1, 1].forEach((side, i) => {
      const { lift, x: forward } = footAt(ph + i * 0.5, amp);
      const ankle = [side * 54, -44 - lift * 1.3 + forward * (back ? -0.1 : 0.1)];
      leg(c, [side * 46, hipY], ankle, put(FOOT_F, ankle), side * (crouch > 0.02 ? 1 : 0.0001), here);
    });
    part(c, upper(PELVIS_F), who.shell, near, { edge: 0.06, ...light });
    part(c, upper(plank(-66, -566, 132, 46, 14)), who.joint, near, { edge: 0.06 });
    part(c, capsule(up([0, -800]), up([0, -846 + nod]), 30, 26), lit(who, flow, 0.02).joint, near);
    const arms = () => [[-1, left, 'left'], [1, right, 'right']].forEach(([side, spec, name]) => {
      const from = up([side * 118, -738]);
      const swing = 0.16 * amp * Math.sin(2 * Math.PI * ph + (side > 0 ? 0 : Math.PI));
      const hanging = [from[0] + side * 30, from[1] + (UPPER_ARM + FOREARM - 12) * (1 - Math.abs(swing) * 0.3)];
      spots[name] = arm(c, from, spec ? up(spec.to) : hanging, { bend: side, ...spec }, { ...here, mirror: spec?.mirror ?? side < 0 }).hand;
    });
    if (back) arms();
    part(c, upper(TORSO_F), who.shell, near, { edge: 0.06, wrap: 0.34, ...light });
    if (back) part(c, upper(plank(-38, -772, 76, 190, 26)), who.joint, near, { edge: 0.05 });
    if (apron && !back) part(c, upper(APRON_F), clothOf(apron), near, { edge: 0.04, wrap: 0.3 });
    if (apron && back) apronTies(c, upper, clothOf(apron), near);
    dressed?.(c, upper);
    head(c, ...headAt, 0.92, { who, lamp: near, turn, back, angle: lean + tilt, eye, mind, disc, mindLight, light });
    if (!back) arms();
  });
  return Object.fromEntries(Object.entries(spots).map(([name, at]) => [name, spotOf(at, x, y, size)]));
}
/** The bow of an apron on his back */
function apronTies(ctx, upper, cloth, lamp) {
  part(ctx, upper(plank(-84, -560, 168, 22, 6)), cloth, lamp);
  for (const side of [-1, 1]) {
    part(ctx, upper(even([[0, -549], [side * 44, -586], [side * 62, -558], [side * 40, -530]], 40)), cloth, lamp);
    part(ctx, upper(even([[side * 4, -540, 1], [side * 22, -540, 1], [side * 34, -420, 1], [side * 12, -424, 1]], 40)), cloth, lamp);
  }
}

// ── from above ──
const TORSO_T = even([[-96, -78], [-40, -112], [40, -108], [92, -66], [104, 0], [92, 66], [40, 108], [-40, 112], [-96, 78], [-112, 0]], 80);
/**
 * A robot straight from above. x, y = his middle, angle = where he looks, h = his height in px (his shoulders are about 0.32 h wide). left, right = his arms: { to: [forward, side] in body units (side > 0 is his right), pose from TOPS, angle }
 * ph and amp = walking, feet show in front and behind. Returns { left, right } = his hands in the picture.
 */
export function robotT(ctx, x, y, h, { who = SHELL.day, lamp = [960, -600], angle = 0, ph = 0, amp = 0, left = null, right = null, turn = 0, eye = 1, mind = 0, glow = 0, light, under = null } = {}) {
  const size = h / 1000;
  const near = lampFor(lamp, x, y, size, angle);
  const lit = { edge: 0.08, wrap: 0.38, ...light };
  const spots = {};
  scaled(ctx, x, y, size, (c) => {
    [-1, 1].forEach((side, i) => part(c, put(FOOT_T, [footAt(ph + i * 0.5, amp).x, side * 54]), shadeOf(who).shell, near, lit));
    under?.(c);
    [[-1, left, 'left'], [1, right, 'right']].forEach(([side, spec, name]) => {
      const from = [0, side * 122];
      const swing = 90 * amp * Math.sin(2 * Math.PI * ph + (side > 0 ? 0 : Math.PI));
      const target = spec?.to ?? [56 + swing, side * 150];
      const bow = elbow(from, target, 128, 158, side * (spec?.bend ?? 1));
      const end = towards(bow, Math.atan2(target[1] - bow[1], target[0] - bow[0]), Math.min(158, Math.hypot(target[0] - bow[0], target[1] - bow[1])));
      const direction = spec?.angle ?? Math.atan2(end[1] - bow[1], end[0] - bow[0]);
      const wrist = along(bow, end, 0.92);
      handT(c, ...wrist, 0.58, { who, pose: spec?.pose ?? 'rest', angle: direction, mirror: side < 0, lamp: near, arm: 0, glow, light });
      part(c, capsule(from, bow, 36, 28), who.joint, near);
      part(c, casing(from, bow, 0.1, 0.84, 42, 34), who.shell, near, lit);
      part(c, casing(bow, wrist, 0.1, 0.92, 36, 24), who.shell, near, lit);
      part(c, oval(bow, 32), who.joint, near, { edge: 0.12 });
      spots[name] = towards(wrist, direction, 58);
    });
    part(c, TORSO_T, who.shell, near, { edge: 0.06, wrap: 0.34, ...light });
    for (const side of [-1, 1]) joint(c, [0, side * 122], 48, who, near, light, 0.74);
    form(c, TORSO_T, null, orb(12, 10, 112, who.shell.dark, 0.7, 1.1)); // the head casts its shade on the shoulders
    headT(c, 22, 0, 0.8, { who, lamp: near, angle: turn, eye, mind, light });
  }, angle);
  return Object.fromEntries(Object.entries(spots).map(([name, at]) => [name, spotOf(at, x, y, size, angle)]));
}
const FOOT_T = even([[-42, -28], [10, -36], [74, -28], [92, 0], [74, 28], [10, 36], [-42, 28], [-54, 0]], 50);
const HEAD_T = even([[-88, 0], [-72, -50], [-26, -76], [30, -74], [74, -46], [92, 0], [74, 46], [30, 74], [-26, 76], [-72, 50]], 100);
const VISOR_T = even([[52, -62, 1], [78, -42], [93, 0], [78, 42], [52, 62, 1], [66, 0]], 60);
/** The head from above, looking to the right at angle 0 */
export function headT(ctx, x, y, size, { who = SHELL.day, lamp = [960, -600], angle = 0, eye = 1, mind = 0, light } = {}) {
  const near = lampFor(lamp, x, y, size, angle);
  scaled(ctx, x, y, size, (c) => {
    if (eye) halo(c, 96, 0, 110, P.g2, 0.55 * eye, { grain: 0.2 });
    for (const sign of [-1, 1]) {
      if (mind) halo(c, -8, sign * 84, 84, P.c1, 0.7 * mind, { grain: 0.2 });
      part(c, plank(-44, sign * 80 - 13, 76, 26, 9), who.joint, near);
      part(c, plank(-36, sign * 86 - 7, 60, 14, 7), between(who.shell, CYAN, mind), near);
    }
    part(c, HEAD_T, who.shell, near, { edge: 0.06, wrap: 0.36, ...light });
    part(c, VISOR_T, who.joint, near, { edge: 0.05 }, eye > 0 && orb(86, 0, 30, P.g1, eye));
  }, angle);
}
