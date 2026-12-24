// A hand in the picture, before anybody draws it: its parts, how each of them lies, and which one covers which. Every skin draws the same parts, so all skins cover each other.
import { mix } from './base.mjs';
import { add, between, bonesOf, cross, dot, eye, FINGERS, MEASURES, minus, THUMB, unitOf } from './hands-bones.mjs';
import { flat, rise } from './hands-light.mjs';
import { backToFront, meeting } from './hands-shape.mjs';
import { trace } from './shapes.mjs';

export const RAD = Math.PI / 180;
/** Radii of a finger: knuckle, first bone, joint, second bone, joint, tip */
export const girthOf = (name) => (name === 'thumb' ? THUMB : MEASURES[name]).radii;

/**
 * seeHand(pose, view) → { bones, ball, facing, front, parts, order }
 * front = how much of the palm we see: 1 = straight into it, 0 = its edge, −1 = the back of the hand
 * A bone part: { name, i, a, b, from, to, way, bent, lift } · a, b = its joints as balls in the picture · from, to = the same in the hand · way = its direction as we see it,
 * bent = degrees between it and the bone before · lift = how far it stands off the palm
 */
export function seeHand(pose, { elbow = null, bare = 1e4, ...view } = {}, girth = 1) {
  const bones = bonesOf(pose);
  const { ball, facing, mirror, inHand } = eye(view);
  bones.reach = 2400; // how long the arm is, from the wrist on
  bones.bare = bare; // how much of it no sleeve covers
  if (elbow) {
    const [x, y] = ball(bones.wrist);
    const [dx, dy] = [elbow[0] - x, elbow[1] - y];
    const length = Math.hypot(dx, dy) || 1;
    const deep = 0.6 * facing(bones.arm)[2]; // how far the arm comes towards us stays as the pose wants it
    const flatPart = Math.sqrt(1 - deep * deep);
    bones.arm = inHand([(dx / length) * flatPart, (dy / length) * flatPart, deep]);
    bones.reach = length / flatPart;
  }
  const front = facing([0, 0, 1])[2];
  const part = (name, i) => {
    const { points, along, pad, across, bends } = bones[name];
    const radii = girthOf(name);
    const [from, to] = [points[i], points[i + 1]];
    const middle = between(from, to, 0.5);
    const way = facing(along[i]);
    // Neighbours that lie almost in line share their light, so no edge shows between them
    const shared = [i - 1, i + 1].filter((k) => along[k]).reduce((sum, k) => add(sum, facing(along[k]), 0.8 * rise(0.55, 0.95, dot(along[i], along[k]))), way);
    return {
      name, i, from, to, way, girth, bent: bends[i], along: along[i], pad: pad[i], across,
      a: ball(from, radii[2 * i] * girth), b: ball(to, (i === 2 ? radii[5] : radii[2 * i + 2]) * girth),
      light: unitOf(shared), z: ball(middle)[2], lift: middle[2],
      /** A ball inside this bone: u along it, out of its soft side and to the thumb side in units */
      inside: (u, radius, out = 0, aside = 0) => ball(add(add(between(from, to, u), pad[i], out), across, aside), radius),
      /** A point on its skin: u along it, degrees round it from the middle of its soft side */
      skin: (u, round, radius) => ball(add(add(between(from, to, u), pad[i], radius * Math.cos(round * RAD)), across, radius * Math.sin(round * RAD))),
    };
  };
  const parts = FINGERS.flatMap((name) => [0, 1, 2].map((i) => part(name, i)));
  parts.push(...[0, 1, 2].map((i) => part('thumb', i)), { name: 'palm', z: 0 });
  // From behind, a finger that bends away disappears behind its knuckle: its first bone is there twice, once behind the hand and once fading out on it
  const hidden = front < 0 ? parts.filter(({ i, way }) => i === 0 && way[2] < -0.6).map((bone) => ({ ...bone, hidden: true })) : [];
  return { bones, ball, facing, inHand, mirror, front, girth, parts, order: (things = []) => backToFront([...parts, ...hidden, ...things], (p, q) => covers(p, q, front)) };
}

/**
 * The held thing as one more part, so the fingers close round it. draw(c, { tilt, turn, angle, light, shade }) paints it with its middle in the grip, x along it, in units of the hand,
 * and may return its outline as points, or { pieces: [outline, …], dark = colour of the shadow }: then the fingers throw their shadow on it.
 * tilt = degrees its far end comes towards us · turn = degrees it is turned round its own axis: 0 = its face looks at us, 90 = we see its edge, 180 = its back · angle = its direction in the picture
 * grip = pose.grip, also with way, front: the directions of its x axis and of its face as we see them, for a thing that hangs down whatever the hand does: { way: [0, 1, 0], front: [0, 0, 1] }
 * and casts: bars { a, b } that throw the shadow of a complicated thing
 */
export function thingIn(seen, grip, draw) {
  const { bones, ball, facing, inHand } = seen;
  const tip = (name) => add(bones[name].points[3], bones[name].pad[2], 0.8 * girthOf(name)[5]);
  const pinched = between(tip('thumb'), between(tip('index'), tip('middle'), grip.middle ?? 0), 0.5);
  const at = between(grip.at, pinched, grip.pinch ?? 0);
  const along = unitOf(grip.way ? inHand(grip.way) : grip.along);
  const front = grip.front ? inHand(grip.front) : grip.face;
  const face = unitOf(add(front, along, -dot(front, along)));
  const [x, y] = ball(at);
  const way = facing(along);
  const angle = Math.atan2(way[1], way[0]);
  const look = facing(face);
  const lying = Math.max(1e-6, Math.hypot(way[0], way[1]));
  const towards = [(-way[0] * way[2]) / lying, (-way[1] * way[2]) / lying, lying]; // square to the thing and to us
  const turn = Math.atan2((look[1] * way[0] - look[0] * way[1]) / lying, dot(look, towards)) / RAD;
  const thick = grip.thick ?? 30;
  const info = { x, y, angle, tilt: Math.asin(Math.max(-1, Math.min(1, way[2]))) / RAD, turn };
  return {
    ...info, thing: true, name: 'thing', at, lift: at[2], z: ball(at)[2], way,
    bar: [ball(add(at, along, -900), thick), ball(add(at, along, 900), thick)],
    casts: grip.casts ?? (grip.flat > 0.5 ? null : [{ a: ball(add(at, along, -340), thick), b: ball(add(at, along, 340), thick) }]),
    sheet: grip.flat > 0.5 ? face : null, sheetFront: Math.sign(look[2]) || 1,
    /** Paints it and returns its outline as points of the hand picture, if the drawing gives one */
    draw(c, light, shade) {
      c.save();
      c.translate(x, y);
      c.rotate(angle);
      const outline = draw(c, { ...info, light, shade });
      c.restore();
      const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
      const put = (points) => points.map(([px, py]) => [x + px * cos - py * sin, y + px * sin + py * cos]);
      if (outline?.pieces) {
        const pieces = outline.pieces.map(put);
        return Object.assign((q) => pieces.forEach((piece) => trace(q, piece)), { dark: outline.dark });
      }
      return Array.isArray(outline) ? put(outline) : null;
    },
  };
}

/** > 0: p lies in front of q, < 0: behind it, 0: they do not touch in the picture */
export function covers(p, q, front) {
  if (q.name === 'palm') return -covers(q, p, front);
  if (p.name === 'palm') {
    if (q.thing) return -Math.sign(q.lift * front) || -1;
    if (q.i === 0) return q.hidden ? 1 : -1; // the first bone grows out of the palm, its root is part of it
    if (q.name === 'thumb') return q.along[2] * front < -0.5 ? 1 : -1;
    return Math.abs(front) < 0.2 ? -Math.sign(q.z) : -Math.sign(q.lift * front);
  }
  if (p.thing) return -covers(q, p, front);
  if (q.thing) {
    if (!q.sheet) {
      const { gap, over } = meeting([p.a, p.b], q.bar);
      return gap > 0 ? 0 : Math.sign(over);
    }
    const height = dot(minus(between(p.from, p.to, p.i ? 0.5 : 0.25), q.at), q.sheet) * q.sheetFront; // a flat thing: the bone lies on our side of it or on the other
    return Math.sign(height);
  }
  if (p.name === q.name) {
    if (p.i === q.i) return 0;
    if (Math.abs(p.i - q.i) > 1) return Math.sign(p.z - q.z);
    return p.i < q.i ? Math.sign(-p.way[2] - q.way[2]) : Math.sign(p.way[2] + q.way[2]); // at a joint the bone that comes towards us is on top
  }
  const { gap, over } = meeting([p.a, p.b], [q.a, q.b]);
  return gap > 6 || Math.abs(over) < 2 ? 0 : Math.sign(over);
}

/** A ring round the arm in the picture: down = how far below the wrist, wide and deep = its half axes, tilt = how far it hangs over to one side */
export function armRing({ bones, ball }, down, wide, deep, tilt = 0, count = 48) {
  const { arm, wrist } = bones;
  const across = unitOf(add([1, 0, 0], arm, -arm[0]));
  const out = unitOf(cross(across, arm));
  const centre = add(wrist, arm, down);
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * 2 * Math.PI;
    return ball(add(add(add(centre, across, wide * Math.cos(angle)), out, deep * Math.sin(angle)), arm, tilt * Math.cos(angle)));
  });
}

/** The bars of the palm with the ball of the thumb, the edge of the hand, the roots of all fingers and the wrist, ready for melt() */
export function palmBars({ bones, ball }, { roots = 0.42 } = {}) {
  const knuckles = FINGERS.map((name) => bones[name].points[0]);
  const girth = [56, 57, 54, 49];
  const heel = [[58, 226, 2], [20, 222, 2], [-24, 222, 2], [-60, 220, 2]];
  const { points, pad } = bones.thumb;
  const belly = ball(add(between(points[0], points[1], 0.45), pad[0], 16), 80);
  return [
    ...knuckles.map((knuckle, i) => [ball(heel[i], [80, 78, 76, 78][i]), ball(knuckle, girth[i])]),
    ...knuckles.map((knuckle, i) => [ball(add(knuckle, [0, 26, 30]), girth[i] - 6), ball(between(add(knuckle, [0, 26, 30]), heel[i], 0.4), girth[i] - 2)]),
    [ball([-96, 180, 22], 74), ball(add(knuckles[3], [2, 60, 24]), 58)],
    [ball(points[0], 84), belly], [belly, ball(points[1], 61)], [ball(points[1], 60), ball(between(points[1], points[2], 0.3), 54)],
    [ball(between(points[0], points[1], 0.9), 30), ball(between(knuckles[0], heel[0], 0.22), 34)], // the web between thumb and hand
    ...FINGERS.map((name, i) => [ball(knuckles[i], girth[i] - 2), ball(between(knuckles[i], bones[name].points[1], roots), MEASURES[name].radii[1] - 9)]),
    ...[56, -54].map((x) => {
      const far = Math.min(bones.reach, bones.bare);
      return [ball([x, 290, 0], 97), ball(add([x, 290, 0], bones.arm, far), mix(97, 138, far / 1500))];
    }),
  ];
}
