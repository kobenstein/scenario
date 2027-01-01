// The person at the controls: a small human made of amber light, without a coat, with headset and gloves. Never a face.
// Her bones are those of the giant in her own measures (GIANT in robot_rig.mjs), so all his words for arms and postures fit her too.
import { form, halo, lin, mix, mixHex, rgba, s2, scaled, trace } from '../../../../bausatz/index.mjs';
import { PERSON } from './look.mjs';
import { handLines, handPoints, layPads } from './robot_hand.mjs';
import { between, footSlice } from './robot_parts.mjs';
import { mixPose } from './robot_poses.mjs';
import { skeleton } from './robot_rig.mjs';
import { edge, fall, LEFT, side } from './robot_skin.mjs';
import { add, dot, hull, mix3, norm, outlineOf, skinOf, smooth, soften, stack, tube } from './robot_solid.mjs';

const BUILD = {
  hip: [44, -470, 0], waist: -545, shoulder: [92, -778, -4], neck: -836, head: [0, -90, 12],
  thigh: 222, shin: 212, upper: 146, forearm: 134, ankle: 40, stance: 48, roll: [70, -22], lap: 56, behind: 196,
  step: 128, lift: 46, weight: 0.55, swing: 0.6, hang: [24, 318, 30], hand: 0.66, knees: [0, -250, 240],
};
/** One cycle of her walk covers this share of her height, as GIANT_STRIDE does for him */
export const PILOT_STRIDE = 0.427;
/** The rungs of the ladder that she climbs lie this share of her height apart, the first one at its foot */
export const RUNG = 0.17;

/** Everything on her is light, only more or less of it */
const GLOW = { jumper: '#ffbd68', trousers: '#ec9a48', shoe: '#a85a26', glove: '#fff3c8', skin: '#ffdca2', hair: '#8f4a1e', glasses: '#41200f', strap: '#6d3a1c', shade: '#c2682a', lit: PERSON.lit, cuff: null, skinShade: null };

/** Runs draw() while her clothes have other colours. wear = some of the names in GLOW */
function dressed(wear, draw) {
  if (!wear) return draw();
  const before = { ...GLOW };
  Object.assign(GLOW, wear);
  try {
    return draw();
  } finally {
    Object.assign(GLOW, before);
  }
}

/** Draws her bare skin: with an outfit its shadow has a colour of its own, else a dark coat would throw its night on her face */
function flesh(draw) {
  return GLOW.skinShade ? dressed({ shade: GLOW.skinShade }, draw) : draw();
}

const TORSO = smooth([[-842, 30, -5, 31, 2], [-834, 44, -5, 38, 2], [-824, 68, -5, 45, 2.1], [-810, 90, -4, 52, 2.2], [-786, 102, -2, 59, 2.3], [-740, 102, 1, 63, 2.4], [-680, 96, 3, 62, 2.4], [-620, 87, 3, 57, 2.3], [-566, 82, 1, 54, 2.3], [-516, 86, 0, 57, 2.3], [-474, 91, -2, 61, 2.4], [-458, 89, -2, 60, 2.4]].map(([y, ...more]) => [y - BUILD.waist, ...more]), 2);
const HIPS = smooth([[-66, 80, 0, 54, 2.3], [-20, 88, -2, 59, 2.3], [18, 84, -2, 56, 2.2], [42, 62, 0, 44, 2.1], [54, 32, 0, 25, 2]], 2);
const SHOE = smooth([[-42, 9, 18], [-36, 20, 38], [-20, 27, 54], [8, 30, 52], [40, 32, 38], [72, 32, 30], [94, 25, 24], [105, 11, 13]], 3);
const SKULL = smooth([[-79, 9, -8, 9, 2], [-74, 32, -8, 35, 2], [-59, 50, -7, 55, 2], [-34, 60, -5, 67, 2.1], [-6, 62, -2, 69, 2.1], [20, 58, 3, 65, 2.1], [41, 50, 8, 55, 2.1], [57, 37, 13, 42, 2], [67, 21, 17, 26, 2], [71, 7, 18, 11, 2]], 2);
/** Down to where her hair goes, by the degrees from her nose */
const HAIRLINE = [[0, -42], [44, -40], [64, -20], [82, -4], [96, 6], [118, 30], [150, 42], [180, 44]];

/** What she can do, as options of giant(), her own measures: her shoulder is at −778, her belt at −545 */
export const PILOT = {
  stand: {},
  walk: { amp: 1 },
  sit: { sit: 1, seat: 260 },
  steer: ({ t }) => ({
    bow: 0.08, nod: -0.1 + 0.08 * Math.sin(0.9 * t), turn: 0.16 * Math.sin(0.55 * t),
    left: { at: [92 + 16 * Math.sin(1.1 * t), -640 + 20 * Math.sin(1.7 * t), 206 + 14 * Math.sin(0.8 * t)], fingers: [-0.3, -0.1, 1], palm: [-0.35, 1, 0.1], elbow: [1, 0.9, -0.4], hand: 'rest' },
    right: { at: [96 + 14 * Math.sin(1.4 * t + 2), -668 + 22 * Math.sin(1.3 * t + 1), 200 + 16 * Math.sin(1.1 * t)], fingers: [-0.25, -0.2, 1], palm: [-0.35, 1, 0.1], elbow: [1, 0.9, -0.4], hand: 'rest' },
  }),
  wave: ({ t }) => ({ tilt: 0.25, lean: -0.04, right: { at: [196 + 26 * Math.sin(6.5 * t), -972, 46], fingers: [0.1 + 0.34 * Math.sin(6.5 * t), -1, 0], palm: [0, 0, 1], elbow: [1, 0.5, 0], hand: 'open' } }),
  point: { nod: 0.5, right: { at: [190, -1112, 90], fingers: [0.26, -1, 0.2], palm: [-1, 0, 0.2], elbow: [1, 0.2, 0], hand: 'point' } },
  lean: { bow: 0.62, nod: 0.55, crouch: 0.1, left: { at: [118, -520, 170], fingers: [-0.2, 1, 0.5], palm: [-0.3, 0.3, -1], elbow: [1, 0, -0.3], hand: 'flat' }, right: { at: [118, -520, 170], fingers: [-0.2, 1, 0.5], palm: [-0.3, 0.3, -1], elbow: [1, 0, -0.3], hand: 'flat' } },
  wall: { bow: 0.12, left: { at: [104, -800, 236], fingers: [0.12, -1, 0.1], palm: [0, 0, 1], elbow: [0.8, 1, 0], hand: 'open' }, right: { at: [104, -800, 236], fingers: [0.12, -1, 0.1], palm: [0, 0, 1], elbow: [0.8, 1, 0], hand: 'open' } },
  open: ({ t }) => {
    const arm = { at: [388, -846 + 6 * Math.sin(1.4 * t), 96], fingers: [1, -0.22, 0.3], palm: [-0.1, -0.35, 1], elbow: [0.2, 1, -0.3], hand: 'open' };
    return { nod: 0.15, left: arm, right: arm };
  },
  hush: { nod: -0.15, right: { at: [4, -884, 104], fingers: [-0.1, -1, 0.05], palm: [-1, 0, -0.35], elbow: [1, 0.7, 0.1], hand: 'point' } },
  glide: { nod: 0.3, left: { at: [30, -1080, 30], fingers: [0, -0.4, 1], palm: [0, -1, 0], elbow: [1, 0, 0], hand: 'fist' }, right: { at: [30, -1080, 30], fingers: [0, -0.4, 1], palm: [0, -1, 0], elbow: [1, 0, 0], hand: 'fist' } },
  climb: { climb: 1, nod: 0.4 },
};

/** The four holds on the ladder: every hand and every foot stays on its rung for three quarters of the cycle and then goes two rungs up. Seen from her body, which rises evenly. */
function climbing(ph) {
  const rung = 1000 * RUNG;
  const hold = (shift, low) => {
    const phase = (((ph + shift) % 1) + 1) % 1;
    const up = phase < 0.75 ? 0 : s2((phase - 0.75) / 0.25);
    return { y: low + 2 * rung * (phase - up), off: Math.sin(Math.PI * up) };
  };
  const hand = (one, shift) => {
    const { y, off } = hold(shift, -6 * rung);
    return { to: [one * 62, y, 150 - 26 * off], fingers: [0, -0.5, 1], palm: [0, 0.4, 1], elbow: [one, 0.8, 0], hand: 'fist' };
  };
  const foot = (one, shift) => {
    const { y, off } = hold(shift, -1.5 * rung);
    return [one * 42, y, 72 - 40 * off];
  };
  return { left: hand(-1, 0), right: hand(1, 0.5), feet: [foot(-1, 0.75), foot(1, 0.25)], amp: 0, crouch: -0.45, bow: 0.22 }; // crouch below 0 = her hips lie higher and nearer to the ladder
}

/** pose = a name, { mix: [a, b, share] } or options → the options of the skeleton */
function postureOf(pose, options) {
  if (typeof pose === 'string') return postureOf(PILOT[pose], options);
  if (typeof pose === 'function') return pose(options);
  if (pose.mix) return mixPose(postureOf(pose.mix[0], options), postureOf(pose.mix[1], options), pose.mix[2]);
  return pose;
}
function poseOf({ pose = 'stand', ...options }) {
  const chosen = { t: 0, ph: 0, eye: 560, far: 4200, seat: 260, ...postureOf(pose, { t: 0, ph: 0, ...options }), ...options };
  return skeleton(chosen.climb ? { ...chosen, ...climbing(chosen.ph) } : chosen, BUILD);
}

/**
 * The person at the controls: pilot(ctx, x, y, h, options), (x, y) = the floor between the feet, h = height standing.
 * pose = 'stand' | 'steer' | 'walk' | 'climb' | 'wave' | 'point' | 'lean' | 'sit' | 'wall' | 'open' | 'hush' | 'glide' (hangs on the thread with both hands), or { mix: ['stand', 'wave', share] },
 *   or options of giant() in her measures. What stands beside pose goes over it: pilot(…, { pose: 'steer', sit: 1, yaw: 180 }) is someone steering on a stool, seen from behind.
 * yaw 0 = towards us, 90 = to the right, 180 = away · turn, nod, tilt = her head · ph = distance / (PILOT_STRIDE * h) for 'walk'
 * 'climb': the ladder stands in front of her, so take yaw 180 or 90. Her (y) rises with it: y = foot of the ladder − 2 * RUNG * h * ph
 * seat = height of the seat, h = 1000 · left, right = an arm of your own, see ARM in robot_poses.mjs · glasses 0..1 = headset on · hair = 'short' | 'bun'
 * glow 0..1 = the light round her · tint = one flat colour instead of light, for a silhouette · t moves her a little
 * wear = other colours for her clothes, for a large picture or several of them side by side: { jumper, trousers, shoe, glove, skin, hair, strap, shade, lit }
 * knit 0..1 = one sees that the jumper is one: rib collar, hem, seams from the neck to the armpits · wash = how much her light washes the cloth out, 1 as ever
 * outfit = clothes that are more than a colour, drawn on the jumper and on the head while she turns under them: { torso(c, k), collar(c, k), head(c, k) }, each of them if it is needed, and cuff = the share of her forearm that the end of the sleeve takes.
 *   k.on(degrees from her front, y, lifted = 0) → its place in the picture, y in her measures (shoulders −800, belt −545; on the head −79 = crown, 71 = chin) · k.patch([[degrees, y], …], lifted) → an outline on her
 *   torso is cut to her outline, collar lies over her neck and under her chin, k.round(y0, y1, lifted0, lifted1) is a band that goes all round her. Then wear may also say cuff = the end of her sleeves and skinShade = the shadow on her skin
 * peeks = seen from behind, the glasses stick out beside her head. Without it they are there only while they are in front of it, and a head that turns shows them all at once
 */
export function pilot(ctx, x, y, h, options = {}) {
  const { glow = 1, tint = null, wear = null, wash = 1 } = options;
  dressed(wear, () => scaled(ctx, x, y, h / 1000, (c) => {
    const body = poseOf(options);
    const parts = partsOf(body, options).sort((a, b) => a.near - b.near);
    if (tint) {
      for (const { lines } of parts) for (const line of lines) form(c, line, tint);
      return;
    }
    const [heartX, heartY] = body.see(body.torso.at(0, -150, 0));
    if (glow > 0) halo(c, heartX, heartY + 90, 620, '#ff8a2e', 0.42 * glow, { flat: 1.2 });
    for (const { paint } of parts) paint(c);
    // her light comes from the chest and thins out towards the feet
    form(c, (q) => parts.forEach(({ lines }) => lines.forEach((line) => trace(q, line))), null, (q) => {
      halo(q, heartX, heartY, 330, GLOW.lit, 0.46 * glow * wash, { op: 'source-over', grain: 0.5, flat: 1.25 });
      const floor = q.createLinearGradient(0, -420, 0, 0);
      floor.addColorStop(0, rgba(GLOW.shade, 0));
      floor.addColorStop(1, rgba(GLOW.shade, 0.5));
      q.fillStyle = floor;
      q.fillRect(-900, -420, 1800, 460);
    });
    if (glow > 0) halo(c, heartX, heartY, 300, GLOW.lit, 0.16 * glow * wash, { grain: 0 });
  }));
}

const TO_RIGHT = [0.94, 0.34];
/** A piece of cloth or skin: flat, its shadow in grain on the right, its light on the left. shades = [shadow, light] if they are to run along a limb */
function cloth(c, lines, colour, girth, shades = [side(lines[0], TO_RIGHT, girth * 1.25, GLOW.shade, 0.95), side(lines[0], LEFT, girth * 0.7, GLOW.lit, 0.8)], rim = [LEFT, 0.8]) {
  form(c, (q) => lines.forEach((line) => trace(q, line)), colour, (q) => {
    for (const { plain, grain } of shades) {
      q.fillStyle = plain(q);
      q.fillRect(-2000, -2500, 4000, 5000);
      grain?.(q);
    }
  });
  edge(c, lines[0], rim[0], 1.2 + 0.03 * girth, GLOW.lit, rim[1]);
}

const unitOf = ([x, y]) => [x / (Math.hypot(x, y) || 1), y / (Math.hypot(x, y) || 1)];
/**
 * A limb of two bones that bends without a seam: each half ends at the line through the joint that halves the angle, and its shadow and its light run along its own edges.
 * radii = half width at the start, at the thickest place, at the joint, at the end. Returns the two halves { lines, paint }.
 */
function limb(see, [a, b, c], [start, thick, middle, end], colour) {
  const [p, q, r] = [a, b, c].map((point) => see(point));
  const [u, v] = [[p, q], [q, r]].map(([from, to]) => unitOf([to[0] - from[0], to[1] - from[1]]));
  const sum = [u[0] + v[0], u[1] + v[1]];
  const [nx, ny] = Math.hypot(...sum) < 0.1 ? [-u[1], u[0]] : unitOf(sum);
  const ball = outlineOf(see, [[b, middle]]);
  const long = (from, to) => Math.hypot(...add(to, from, -1));
  const halves = [
    { ends: [p, q], girths: [start, middle], axis: u, way: 1, tubes: tube(a, b, [[-0.4 * start, 0.85 * start], [0.14 * long(a, b), thick], [0.6 * long(a, b), mix(thick, middle, 0.5)], [long(a, b), middle]], [0.7 * start, 0]) },
    { ends: [q, r], girths: [middle, end], axis: v, way: -1, tubes: tube(b, c, [[0, middle], [0.35 * long(b, c), mix(middle, end, 0.2)], [long(b, c), end]], [0, 3]) },
  ];
  return halves.map(({ ends: [from, to], girths, axis, way, tubes }) => {
    const lines = [outlineOf(see, tubes), ball];
    /** Shading that starts at the edge towards d and goes `deep` into the limb */
    const along = (d, deep, tint, alpha) => {
      const across = [-axis[1], axis[0]];
      const share = across[0] * d[0] + across[1] * d[1];
      const [x, y] = across.map((value) => value * Math.sign(share || 1));
      const [s, e] = [[from, girths[0]], [to, girths[1]]].map(([point, girth]) => [point[0] + x * girth * point[2], point[1] + y * girth * point[2]]);
      const [ex, ey] = unitOf([e[0] - s[0], e[1] - s[1]]);
      const inwards = ey * x - ex * y > 0 ? [-ey, ex] : [ey, -ex];
      return [fall(s[0], s[1], s[0] + inwards[0] * deep, s[1] + inwards[1] * deep, tint, alpha * s2(lin(0, 0.5, Math.abs(share)))), [x, y], s2(lin(0, 0.5, Math.abs(share)))];
    };
    const [shadow] = along(TO_RIGHT, middle * 1.35, GLOW.shade, 0.95);
    const [light, towards, share] = along(LEFT, middle * 0.75, GLOW.lit, 0.8);
    return {
      lines,
      paint(ctx) {
        const [mx, my] = [q[0] + nx * way * 0.8, q[1] + ny * way * 0.8];
        const far = 2000;
        const [sx, sy, bx, by] = [-ny * far, nx * far, -nx * way * far, -ny * way * far];
        ctx.save();
        ctx.beginPath();
        trace(ctx, [[mx + sx, my + sy], [mx - sx, my - sy], [mx - sx + bx, my - sy + by], [mx + sx + bx, my + sy + by]]);
        ctx.clip();
        cloth(ctx, lines, colour, middle, [shadow, light], [towards, 0.8 * share]);
        ctx.restore();
      },
    };
  });
}

/** What an outfit needs to draw on an upright body of hers. from = the number that is taken off its y */
function clothesOn(see, where, rows, from = 0) {
  const { on, sees, beside } = skinOf(see, where, rows);
  const spot = (degrees, y, lifted = 0) => on(0, degrees, y - from, lifted).slice(0, 2);
  const patch = (points, lifted = 0) => points.flatMap(([degrees, y], i) => {
    const [to, low] = points[(i + 1) % points.length];
    return Array.from({ length: 6 }, (_, step) => spot(mix(degrees, to, step / 6), mix(y, low, step / 6), lifted));
  });
  const round = (y0, y1, out0 = 0, out1 = out0) => {
    const seen = Array.from({ length: 19 }, (_, i) => 10 * i - 90 - beside(0));
    return [...seen.map((degrees) => spot(degrees, y0, out0)), ...seen.reverse().map((degrees) => spot(degrees, y1, out1))];
  };
  return { on: spot, patch, round, sees: (degrees, half = 0) => sees(degrees, half), front: beside(0), lit: GLOW.lit, shade: GLOW.shade };
}

function partsOf({ see, body, pelvis, torso, head, legs, arms }, { glasses = 1, hair = 'short', knit = 0, peeks = false, outfit = null }) {
  const [belly, chest] = [pelvis.origin[2], torso.at(0, -150, 0)[2]];
  const part = (near, line, colour, girth) => ({ near, lines: [line], paint: (c) => cloth(c, [line], colour, girth) });
  const lower = legs.flatMap(({ hip, knee, ankle, foot }) => {
    const near = mix(hip[2], knee[2], 0.6);
    const [thigh, calf] = limb(see, [hip, knee, ankle], [46, 48, 35, 28], GLOW.trousers);
    const shoe = soften(hull(SHOE.flatMap((slice) => footSlice(foot, slice).map(see))));
    const raised = s2(lin(0.8, 0.5, dot(norm(add(knee, hip, -1)), body.axes[1]))); // a hanging leg comes out from under the jumper, on a chair the thigh lies in front of it
    const low = Math.min(near, belly - 1);
    return [part(low - 0.2, shoe, GLOW.shoe, 40), { near: low - 0.1, ...calf }, ...between(thigh, low, Math.max(near, chest + 21), raised)];
  });
  const jumper = outlineOf(see, stack(torso, TORSO));
  const trunk = [
    part(belly + 2, outlineOf(see, stack(pelvis, HIPS)), GLOW.trousers, 80),
    part(chest + 19, outlineOf(see, tube(torso.at(0, -266, -8), head.at(0, 40, -8), [[0, 33], [110, 30]], [0, 0])), mixHex(GLOW.skin, GLOW.skinShade ?? GLOW.shade, 0.5), 30),
    { near: chest + 20, lines: [jumper], paint: (c) => { cloth(c, [jumper], GLOW.jumper, 90); if (knit > 0) seams(c, see, torso, jumper, knit); if (outfit?.torso) form(c, jumper, null, (q) => outfit.torso(q, clothesOn(see, torso, TORSO, BUILD.waist))); } },
    ...(outfit?.collar ? [{ near: chest + 20.6, lines: [], paint: (c) => outfit.collar(c, clothesOn(see, torso, TORSO, BUILD.waist)) }] : []),
    ...(knit > 0 ? [part(chest + 20.5, outlineOf(see, tube(torso.at(0, -314, -9), torso.at(0, -283, -6), [[0, 37], [31, 46]], [5, 3])), mixHex(GLOW.jumper, GLOW.shade, 0.45), 26)] : []),
  ];
  const upper = arms.flatMap((arm) => {
    const { shoulder, elbow, wrist } = arm;
    const { before } = handLines({ ...arm, holds: null }, see);
    const [sleeve, fore] = limb(see, [shoulder, elbow, wrist], [36, 37, 27, 21], GLOW.jumper);
    const cuff = part(0, outlineOf(see, outfit?.cuff ? tube(mix3(elbow, wrist, 1 - outfit.cuff), add(wrist, arm.along, 5), [[0, 22.5], [20, 21.5]], [2, 2]) : tube(mix3(elbow, wrist, 0.82), add(wrist, arm.along, 8), [[0, 25], [32, 23]], [4, 4])), GLOW.cuff ?? GLOW.glove, 24);
    const hand = { lines: before, paint: (c) => layPads(c, before, GLOW.glove, rgba(GLOW.skinShade ?? GLOW.shade, 0.8), 1.1) };
    const [x, y] = see(shoulder);
    /** … with the shadow that it throws on her */
    const over = (one) => ({
      ...one,
      paint(c) {
        form(c, jumper, null, (q) => {
          q.translate(7, 15);
          form(q, (e) => one.lines.forEach((line) => trace(e, line)), rgba(GLOW.shade, 0.42));
        });
        one.paint(c);
      },
    });
    const grown = { // in front of her chest the sleeve grows out of the shoulder without an edge
      ...sleeve,
      paint(c) {
        sleeve.paint(c);
        form(c, (q) => sleeve.lines.forEach((line) => trace(q, line)), null, (q) => {
          const soft = q.createRadialGradient(x, y - 14, 0, x, y - 14, 84);
          for (const [at, share] of [[0, 1], [0.6, 1], [0.8, 0.5], [1, 0]]) soft.addColorStop(at, rgba(GLOW.jumper, share));
          q.fillStyle = soft;
          q.fillRect(x - 90, y - 104, 180, 180);
        });
      },
    };
    const [sleeveZ, foreZ, handZ] = [mix(shoulder[2], elbow[2], 0.6), mix(elbow[2], wrist[2], 0.6), wrist[2]];
    return [[grown, sleeveZ, 0, 44], [over(fore), foreZ, 0.2, -30], [cuff, foreZ, 0.3, -30], [over(hand), handZ, 0.4, -40]].flatMap(([one, z, rank, from]) => (
      between(one, Math.min(z, belly - 80) + rank, chest + 60 + Math.max(0, z - chest) + rank, s2(lin(from, from + 36, z - chest)))
    ));
  });
  return [...lower, ...trunk, { near: Math.max(head.origin[2], chest) + 40, ...headOf(see, head, { glasses, hair, peeks, outfit }) }, ...upper];
}

/** What makes the jumper one: the hem and two seams from the neck to the armpits, on the side that we see */
function seams(c, see, torso, jumper, knit) {
  const back = see(torso.at(0, -200, -58))[2] > see(torso.at(0, -200, 58))[2] ? -1 : 1;
  form(c, jumper, null, (q) => {
    form(q, outlineOf(see, stack(torso, TORSO.filter(([y]) => y > 62))), rgba(GLOW.shade, 0.5 * knit));
    q.lineCap = 'round';
    for (const one of [-1, 1]) {
      const line = Array.from({ length: 9 }, (_, i) => see(torso.at(one * mix(42, 97, (i / 8) ** 0.8), mix(-288, -176, i / 8), back * mix(40, 34, i / 8))));
      for (const [shift, wide, colour] of [[2.6, 2.4, rgba(GLOW.lit, 0.55 * knit)], [0, 3.4, rgba(GLOW.shade, 0.8 * knit)]]) {
        q.strokeStyle = colour;
        q.lineWidth = wide;
        q.beginPath();
        line.forEach(([x, y], i) => (i ? q.lineTo(x + shift, y + shift) : q.moveTo(x + shift, y + shift)));
        q.stroke();
      }
    }
  });
}

/** Hair, a face without features, the headset with its strap */
function headOf(see, head, { glasses, hair, peeks, outfit }) {
  const { on, sees, beside } = skinOf(see, head, SKULL);
  const skull = outlineOf(see, stack(head, SKULL));
  const front = beside(0); // where her nose looks, in degrees from us
  const seen = Array.from({ length: 25 }, (_, i) => 7.5 * i - 90 - front);
  const hairAt = (degrees) => {
    const away = Math.abs((((degrees + 180) % 360) + 360) % 360 - 180);
    const next = Math.max(1, HAIRLINE.findIndex(([value]) => value >= away));
    const [[a, from], [b, to]] = [HAIRLINE[next - 1], HAIRLINE[next]];
    return mix(from, to, s2((away - a) / (b - a)));
  };
  const line = seen.map((degrees) => on(0, degrees, hairAt(degrees), 2));
  const up = see(head.at(0, -400, 0));
  const cap = [...line, [up[0] + 400, up[1]], [up[0] - 400, up[1]]];
  const bun = hair === 'bun' && outlineOf(see, [[head.at(0, -58, -58), 27]]);
  const behind = !sees(0, 62); // she looks away from us, so her head hides the glasses or most of them
  const box = glasses > 0 && (peeks || !behind) && soften(hull((peeks ? [[-32, 0.72], [-28, 0.92], [-20, 1], [9, 1], [17, 0.92], [21, 0.72]] : [[-30, 1], [19, 1]]).flatMap(([y, deep]) => [[-62, 2], [-54, 16], [-40, 24], [-16, 27], [16, 27], [40, 24], [54, 16], [62, 2]].map(([degrees, out]) => on(0, degrees, y, out * deep * glasses)))), 2);
  const strap = glasses > 0 && seen.filter((degrees) => Math.abs((((degrees + 180) % 360) + 360) % 360 - 180) > 50);
  return {
    lines: [skull, bun, box].filter(Boolean),
    paint(c) {
      if (box && behind) cloth(c, [box], GLOW.glasses, 14);
      if (bun) form(c, bun, GLOW.hair, side(bun, LEFT, 22, PERSON.base, 0.75).grain);
      flesh(() => cloth(c, [skull], GLOW.skin, 56));
      form(c, skull, null, (q) => {
        cloth(q, [cap], GLOW.hair, 1);
        for (const { grain } of [side(skull, LEFT, 34, PERSON.base, 0.75), side(skull, TO_RIGHT, 60, GLOW.glasses, 0.5)]) form(q, cap, null, grain);
        if (strap.length > 1) form(q, [...strap.map((degrees) => on(0, degrees, -13, 3)), ...strap.reverse().map((degrees) => on(0, degrees, 5, 3))], GLOW.strap);
      });
      outfit?.head?.(c, clothesOn(see, head, SKULL));
      if (!box || behind) return;
      cloth(c, [box], GLOW.glasses, 14);
      const shine = [-44, -36, -28, -20].map((degrees) => on(0, degrees, -19, 24));
      form(c, [...shine, ...shine.map(([x, y]) => [x, y + 4.5]).reverse()], rgba(GLOW.lit, 0.8 * glasses));
    },
  };
}

/** Where her parts lie in the picture: hands.left, hands.right = [x, y] of the grip · head = { x, y, r }, crown = [x, y] for a hat · chest = [x, y] · feet = [left, right] */
export function pilotAt(x, y, h, options = {}) {
  const { see, torso, head, arms, legs } = poseOf(options);
  const k = h / 1000;
  const at = (point) => {
    const [px, py] = see(point);
    return [x + k * px, y + k * py];
  };
  const [middle, crown] = [at(head.origin), at(head.at(0, -84, -4))];
  return {
    hands: { left: at(handPoints(arms[0]).grip), right: at(handPoints(arms[1]).grip) },
    head: { x: middle[0], y: middle[1], r: Math.hypot(crown[0] - middle[0], crown[1] - middle[1]) }, crown,
    chest: at(torso.at(0, -180, 60)), feet: legs.map(({ ankle }) => at(ankle)),
  };
}
