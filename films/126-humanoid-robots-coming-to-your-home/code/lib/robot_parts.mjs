// What he is made of, from back to front. A part = { near, group, kind, lines, paint }: how near it is, its outlines in the picture and the way it looks in the light.
import { clamp, form, halo, lin, mix, mixHex, orb, P, rgba, s2, sh, trace, unit } from '../../../../bausatz/index.mjs';
import { PERSON, SHELL, SOCK, SOFTWARE } from './look.mjs';
import { drawHeld, drawPads, handLines } from './robot_hand.mjs';
import { SHOULDER, WAIST } from './robot_rig.mjs';
import { boxOf, fall, LEFT, lit, RIGHT, rubber, shell, side, tones } from './robot_skin.mjs';
import { add, cross, dot, hull, mix3, norm, outlineOf, RAD, rowAt, skinOf, smooth, soften, stack, tube } from './robot_solid.mjs';

// ── his round bodies: [height, half width, middle, half depth, roundness], heights from the origin of their place ──
export const HELMET = smooth([[-94, 6, 0, 6, 2.1], [-91, 32, 0, 31, 2.1], [-82, 57, 0, 55, 2.1], [-66, 78, 0, 75, 2.2], [-43, 94, 1, 90, 2.3], [-14, 103, 2, 97, 2.3], [14, 104, 3, 98, 2.3], [40, 97, 3, 92, 2.3], [61, 82, 4, 78, 2.2], [77, 60, 4, 58, 2.2], [85, 38, 4, 37, 2.2], [88, 16, 4, 16, 2.2], [89.3, 1, 4, 1, 2.2]], 2);
const CHEST = [[-806, 46, -6, 38, 2], [-804, 82, -6, 62, 2.2], [-797, 118, -5, 84, 2.4], [-783, 148, -4, 104, 2.6], [-758, 170, 0, 123, 2.7], [-714, 183, 5, 137, 2.7], [-655, 187, 9, 143, 2.6], [-590, 183, 10, 141, 2.5], [-530, 173, 9, 134, 2.5], [-486, 162, 7, 126, 2.4], [-466, 156, 6, 122, 2.4], [-463, 146, 6, 114, 2.4]];
export const TORSO = smooth(CHEST.map(([y, ...more]) => [y - WAIST, ...more]), 2);
const HIPS = smooth([[-53, 140, 6, 110, 2.4], [-50, 150, 6, 117, 2.4], [-30, 143, 5, 112, 2.4], [-8, 129, 4, 102, 2.4], [12, 106, 3, 86, 2.3], [24, 76, 2, 62, 2.2], [30, 34, 0, 30, 2]], 2);
/** The foot in its sock, from the heel to the toes: [z, half width, height] */
const FOOT = smooth([[-80, 12, 26], [-75, 32, 54], [-60, 47, 78], [-34, 55, 92], [0, 59, 94], [36, 62, 86], [72, 65, 73], [100, 62, 60], [120, 51, 46], [132, 34, 31], [137, 14, 16]], 3);
const FOOT_RINGS = [-80, -42, -14, 12, 38, 64, 90, 137]; // from ring to ring blue and cream, blue at the heel and at the toes
/** The middle of his chest, where the little door sits: height in the torso */
const HEART = -628 - WAIST;

// ── helpers ──
const tubeOf = (see, a, b, radii, soft) => outlineOf(see, tube(a, b, radii, soft));
const along = (see, a, b) => {
  const [p, q] = [see(a), see(b)];
  return [q[0] - p[0], q[1] - p[1]];
};
/** The shadow that the part above throws on a tube, from a to b. On a tube that points at us it would be a hard line, so it goes. */
const under = (see, a, b, tone, alpha = 0.9) => {
  const [from, to] = [see(a), see(b)];
  const long = Math.hypot(to[0] - from[0], to[1] - from[1]) / (from[2] * Math.hypot(...add(b, a, -1)));
  return fall(from[0], from[1], to[0], to[1], tone.dark, alpha * s2(lin(0.45, 0.9, long)), 0);
};
/**
 * A part that comes from behind another one to its front: on the way it is drawn in both places, so nothing jumps. share 1 = in front
 * edge(share) = the outlines that hold what is already in front. Without them it fades over.
 */
export const between = (part, behind, front, share, edge = null) => [
  ...(share < 1 ? [{ ...part, near: behind }] : []),
  ...(share > 0 ? [{ ...part, near: front, paint: share < 1 ? partly(part.paint, share, edge, part.whole ? null : part.lines) : part.paint }] : []),
];
const partly = (paint, share, edge, lines = null) => (c) => {
  const open = edge?.(share);
  if (open && lines?.length) { // cutting is slow, and mostly there is nothing to cut
    const seen = lines.flat().map((point) => inside(open, point));
    if (!seen.includes(true)) return;
    if (!seen.includes(false)) {
      paint(c);
      return;
    }
  }
  c.save();
  if (open) {
    c.beginPath();
    for (const line of open) trace(c, line);
    c.clip('evenodd');
  } else c.globalAlpha *= share;
  paint(c);
  c.restore();
};
/** Is a point inside these outlines, counted even-odd? */
const inside = (outlines, [x, y]) => {
  let odd = false;
  for (const line of outlines) {
    for (let i = 0, j = line.length - 1; i < line.length; j = i++) {
      const [[ax, ay], [bx, by]] = [line[i], line[j]];
      if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) odd = !odd;
    }
  }
  return odd;
};
/** A straight edge that wanders from (x + dx, y + dy) back to (x − dx, y − dy) */
const straight = ([x, y], [dx, dy]) => (share) => {
  const [mx, my, wide] = [x + dx * (1 - 2 * share), y + dy * (1 - 2 * share), 900 / Math.hypot(dx, dy)];
  return [[[mx - dy * wide, my + dx * wide], [mx + dy * wide, my - dx * wide], [mx + (dx + dy) * wide, my + (dy - dx) * wide], [mx + (dx - dy) * wide, my + (dy + dx) * wide]]];
};
/** The edge of a body that draws back by (dx, dy) and lets go of what it covered */
const drawnBack = (body, [dx, dy]) => (share) => [FIELD, body.map(([x, y]) => [x + dx * share, y + dy * share])];
const FIELD = [[-4000, -4000], [4000, -4000], [4000, 4000], [-4000, 4000]];

// ── legs ──
function legParts({ see, body, pelvis }, { hip, knee, ankle, foot }, tone, far) {
  const thigh = tubeOf(see, hip, knee, [[-14, 62], [30, 71], [80, 71], [135, 63], [161, 58]], [40, 22]);
  const calf = tubeOf(see, knee, ankle, [[9, 57], [55, 62], [110, 58], [168, 50]], [22, 0]);
  const joint = outlineOf(see, [[knee, 49]]);
  // A hanging leg comes out from under his hips, a lifted one lies in front of them. All in all a leg is one thing, the other leg is never in between.
  const way = norm(add(knee, hip, -1));
  const lifted = liftOf({ body, pelvis }, { hip, knee });
  const middle = mix(hip[2], knee[2], 0.55);
  const behind = Math.min(middle, pelvis.origin[2] + 20);
  const turned = 36 * s2(lin(-0.3, -0.75, pelvis.axes[2][2]));
  const forward = lifted * s2(lin(-34 + turned, 26 + turned, middle - pelvis.origin[2])); // from behind a lifted thigh goes away from us and stays under his hips
  const near = forward > 0 ? Math.max(middle + 30, pelvis.origin[2] + 27) : behind;
  const [from, to] = [see(add(hip, way, -20)), see(add(knee, way, 20))];
  const out = straight([(from[0] + to[0]) / 2, (from[1] + to[1]) / 2], [(to[0] - from[0]) / 2, (to[1] - from[1]) / 2 + 30 * lifted]);
  const shadow = under(see, add(hip, pelvis.axes[1], 24), add(hip, pelvis.axes[1], 96), tone, 0.9 * (1 - 0.7 * lifted));
  /** All of a leg goes over together, rank = its order within the leg */
  const layer = (part, rank) => between({ ...part, group: 'legs' }, behind + rank, near + rank, forward, out);
  return [
    [{ kind: 'joint', lines: [joint], paint: (c) => rubber(c, joint, tone) }, -0.1],
    [{ kind: 'shell', lines: [thigh], paint: (c) => shell(c, thigh, tone, { along: along(see, hip, knee), girth: 70, far, steps: [shadow] }) }, 0],
    [{ kind: 'shell', lines: [calf], paint: (c) => shell(c, calf, tone, { along: along(see, knee, ankle), girth: 60, far, steps: [under(see, mix3(knee, ankle, 0.05), mix3(knee, ankle, 0.34), tone)] }) }, 0.1],
    ...sockParts(see, { knee, ankle, foot }, tone, far).map((part, i) => [part, 0.3 + 0.1 * i]),
  ].flatMap((part) => layer(...part));
}
/** 0 = the thigh hangs, 1 = it is lifted, as on a chair */
const liftOf = ({ body, pelvis }, { hip, knee }) => {
  const way = norm(add(knee, hip, -1));
  return s2(lin(0.72, 0.5, Math.max(dot(way, body.axes[1]), dot(way, pelvis.axes[1]))));
};

/** Ringed sock, stripe by stripe: the shaft with its cuff and the foot */
function sockParts(see, { knee, ankle, foot }, tone, far) {
  const cream = mixHex(mixHex(SOCK.cream, SOCK.shade, 0.5 * far + 0.5 * tone.night), SHELL.joint, 0.4 * tone.night);
  const blue = mixHex(SOCK.blue, SHELL.joint, 0.4 * far + 0.55 * tone.night);
  const [towards, away] = tone.l < tone.r ? [RIGHT, [-0.9, 0.44]] : [LEFT, [0.9, 0.44]];
  const draw = (stripes, deep, stitches = null) => (c) => {
    const all = hull(stripes.flatMap(({ line }) => line));
    for (const { line, dyed } of stripes) form(c, line, dyed ? blue : cream);
    const knitted = { grain: unit() > CLOSE && stitches ? (q) => knit(q, see, stitches, tone) : null };
    lit(c, all, null, knitted, side(all, away, deep * 1.7, mixHex(SOCK.shade, SHELL.dark, 0.35), 0.3 + 0.65 * tone.shade), side(all, towards, deep * 0.5, tone.light, Math.max(tone.l, tone.r)));
  };
  const up = norm(add(knee, ankle, -1));
  const [bottom, top] = [add(ankle, up, -16), add(ankle, up, 66)];
  const RINGS = 3;
  const radius = (share) => mix(50, 57, share);
  const shaft = Array.from({ length: RINGS }, (_, i) => {
    const [a, b] = [i / RINGS, (i + 1) / RINGS];
    return { dyed: i % 2 === 0, line: tubeOf(see, mix3(bottom, top, a), mix3(bottom, top, b), [[0, radius(a)], [82 / RINGS, radius(b)]]) };
  });
  const above = see.faces(top, up) > 0; // we look down on his leg: every ring covers the one below it. From below it is the other way round.
  if (!above) shaft.reverse();
  const cuff = { line: tubeOf(see, add(top, up, -4), add(top, up, 24), [[0, 62], [28, 61]], [7, 7]) };
  const slices = (from, to) => [rowAt(FOOT, from), ...FOOT.filter(([z]) => z > from && z < to), rowAt(FOOT, to)];
  const toes = FOOT_RINGS.slice(1).map((to, i) => ({
    dyed: i % 2 === 0, near: foot.at(0, 0, (FOOT_RINGS[i] + to) / 2)[2], line: soften(hull(slices(FOOT_RINGS[i], to).flatMap((slice) => footSlice(foot, slice).map(see)))),
  })).sort((a, b) => a.near - b.near);
  return [
    {
      kind: 'sock', lines: [...shaft, cuff].map(({ line }) => line),
      paint(c) {
        const rings = [() => draw(shaft, 56, tubeStitches(bottom, top, radius))(c), () => draw([cuff], 56, tubeStitches(add(top, up, -4), add(top, up, 24), () => 62))(c)];
        for (const ring of above ? rings : rings.reverse()) ring();
      },
    },
    { kind: 'sock', lines: toes.map(({ line }) => line), paint: draw(toes, 64, footStitches(foot)) },
  ];
}
/** From this size on (pixels per unit) his socks are knitted and his shell has its fine seams */
const CLOSE = 1.7;
const COLUMNS = 60; // stitches round a leg
/** Stitches = { rows, spot(row, column) → [point, normal] }, here round a shaft from a to b with radius(share) */
function tubeStitches(a, b, radius) {
  const axis = norm(add(b, a, -1));
  const u = norm(cross(axis, Math.abs(axis[2]) < 0.9 ? [0, 0, 1] : [0, 1, 0]));
  const v = cross(axis, u);
  const rows = Math.round(Math.hypot(...add(b, a, -1)) / 4.4);
  return {
    rows,
    spot(row, column) {
      const angle = (column / COLUMNS) * 2 * Math.PI;
      const normal = add(u.map((value) => value * Math.cos(angle)), v, Math.sin(angle));
      return [add(mix3(a, b, row / rows), normal, radius(row / rows)), normal];
    },
  };
}
/** … and on the foot, from the heel to the toes */
const footStitches = (foot) => ({
  rows: 47,
  spot(row, column) {
    const z = mix(-77, 134, row / 47);
    const angle = (column / COLUMNS) * 2 * Math.PI;
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
    const [, wide, high] = rowAt(FOOT, z);
    const swell = (rowAt(FOOT, z + 5)[1] - rowAt(FOOT, z - 5)[1]) / 10;
    return [foot.at(...onSlice(cos, sin, wide, high), z), norm(foot.way(cos, -sin, -swell))];
  },
});
/** Rows of small v on the side that we see, all of them one path */
function knit(c, see, { rows, spot }, tone) {
  c.save();
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.lineWidth = 0.8;
  c.strokeStyle = rgba(mixHex(SHELL.joint, SOCK.blue, 0.4), 0.26 - 0.08 * tone.night);
  c.beginPath();
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < COLUMNS; column++) {
      const here = spot(row, column);
      if (see.faces(...here) < 0.1) continue;
      const [[ax, ay], [bx, by], [dx, dy]] = [spot(row + 0.85, column - 0.4), here, spot(row + 0.85, column + 0.4)].map(([point]) => see(point));
      c.moveTo(ax, ay);
      c.lineTo(bx, by);
      c.lineTo(dx, dy);
    }
  }
  c.stroke();
  c.restore();
}
/** A slice through a soft foot: it bulges a little above the floor and stands on a smaller sole */
export const footSlice = (foot, [z, wide, high], count = unit() > CLOSE ? 56 : 24) => Array.from({ length: count }, (_, i) => foot.at(...onSlice(Math.cos((i / count) * 2 * Math.PI), Math.sin((i / count) * 2 * Math.PI), wide, high), z));
const onSlice = (cos, sin, wide, high) => [wide * Math.sign(cos) * Math.abs(cos) ** (sin > 0 ? 0.86 : 0.5), -high * (0.3 + (sin > 0 ? 0.7 : 0.3) * Math.sign(sin) * Math.abs(sin) ** 0.92)];

// ── trunk ──
/** How near his chest is. Arms and head have to know whether they lie in front of it. */
const nearOf = ({ pelvis, torso }) => Math.max(torso.at(0, -180, 0)[2] + 34, pelvis.origin[2] + 27);

function trunkParts(pose, body, tone, chest, neckSeen = 1) {
  const { see, pelvis, torso, head } = pose;
  const hips = outlineOf(see, stack(pelvis, HIPS));
  const waist = outlineOf(see, [...stack(pelvis, [[-46, 142, 4, 110, 2.4]]), ...stack(torso, [[-24, 146, 6, 112, 2.4]])]);
  const [belt, near] = [pelvis.origin[2], nearOf(pose)];
  const throat = see(torso.at(0, -346, 20));
  const chin = (c) => {
    c.save();
    c.translate(throat[0], throat[1]);
    c.scale(1.6, 0.5);
    orb(10, 0, 76, tone.dark, neckSeen, 0.7)(c);
    c.restore();
  };
  const paintBody = (c) => {
    shell(c, body, tone, { girth: 170, steps: [{ grain: chin }] });
    form(c, body, null, (q) => {
      for (const [i, one] of [-1, 1].entries()) socket(q, see, torso, one, tone, tone.close ? pose.arms[i].shoulder : null);
      back(q, see, torso, tone);
    });
    if (chest) onChest(c, see, torso, chest, tone);
  };
  const [up, down] = [torso.way(0, -1, 0), torso.axes[1]];
  const collar = s2(lin(-0.03, 0.3, see.faces(torso.at(0, -350, 0), up))); // the more we look into his collar, the lower his neck begins in it
  const neck = [-340, mix(-353, -330, collar)].map((y) => outlineOf(see, [...stack(torso, [[y, 54, -4, 48]]), ...stack(head, [[74, 48, 0, 46]])]));
  const leaning = s2(lin(0.08, 0.22, down[2])); // he leans away from us: then his hips cover the edge of his chest
  return [
    { near: Math.min(belt, torso.at(0, -180, 0)[2]) - 12, kind: 'joint', lines: [waist], paint: (c) => rubber(c, waist, tone) },
    ...between({ kind: 'shell', lines: [hips], paint: (c) => shell(c, hips, tone, { along: along(see, pelvis.at(0, 0, 0), pelvis.at(0, 300, 0)), girth: 150, steps: [under(see, pelvis.at(0, -54, 0), pelvis.at(0, -16, 0), tone, 0.8)] }) }, belt + 26, near + 0.5, leaning),
    { near, kind: 'body', lines: [body], paint: paintBody },
    ...neck.slice(0, collar > 0 ? 2 : 1).map((line, i) => ({ near: i ? near + 0.4 : near - 4, kind: 'joint', lines: [line], paint: i && neckSeen < 1 ? (c) => { c.save(); c.globalAlpha *= neckSeen; rubber(c, line, tone); c.restore(); } : (c) => rubber(c, line, tone) })),
  ].map((part) => ({ ...part, group: 'torso' }));
}

/** The dark cup in which the ball of his shoulder turns, seen as a crescent beside it. ball = where the ball is now */
function socket(c, see, torso, one, tone, ball = null) {
  const outwards = torso.way(one * 0.92, 0.04, 0.4);
  const radius = 68 * s2(lin(0.02, 0.3, outwards[2])) - 9 * lin(0.7, 0.92, outwards[2]); // seen straight on it hides behind the ball
  if (radius < 1) return;
  const lifted = ball ? add(ball, torso.at(one * SHOULDER[0], SHOULDER[1] - WAIST, 0), -1) : [0, 0, 0];
  if (Math.hypot(...lifted) > 6) { // a raised arm takes its cup along: a crescent on the side of his body, wherever the ball is
    const grown = s2(lin(0.02, 0.3, outwards[2]));
    rubber(c, outlineOf(see, [[add(ball, torso.way(-one, 0.3, 0.1), 19 * grown), 62]]), tone);
    return;
  }
  const middle = torso.at(one * 164, SHOULDER[1] - WAIST + 2, 4);
  rubber(c, tubeOf(see, middle, add(middle, outwards, 12), [[0, radius], [8, radius]]), tone);
}

/** Air vents and a type plate on his back */
function back(c, see, torso, tone) {
  const { on, sees, beside } = skinOf(see, torso, TORSO);
  if (!sees(180, 20)) return;
  c.globalAlpha *= lin(110, 98, Math.abs(beside(180)));
  const patch = (from, to, high, low) => [...[0, 0.25, 0.5, 0.75, 1].map((u) => on(180, mix(from, to, u), high)), ...[1, 0.75, 0.5, 0.25, 0].map((u) => on(180, mix(from, to, u), low))];
  for (let i = 0; i < 5; i++) {
    const y = -262 + 17 * i;
    form(c, patch(-20, 20, y, y + 8), tone.joint);
    form(c, patch(-20, 20, y + 8, y + 9.6), rgba(tone.light, 0.5 * Math.max(tone.l, tone.r)));
  }
  form(c, patch(-9, 9, -150, -128), mixHex(tone.base, tone.light, 0.35));
  form(c, patch(-6.5, 6.5, -143, -140), tone.dark);
  form(c, patch(-6.5, 2, -136, -134), tone.dark);
}

/**
 * The flat field in the middle of his chest: at(x, y, z) → its place in the picture, z = in front of the chest · matrix = the transform that puts a drawing on it
 * seen 0..1 = how much of it we see
 */
export function chestField(see, torso) {
  const { point, beside } = skinOf(see, torso, TORSO);
  const origin = point(0, 0, HEART, 0.5);
  const x = norm(add(point(0, 10, HEART, 0.5), point(0, -10, HEART, 0.5), -1));
  const y = norm(add(point(0, 0, HEART + 40, 0.5), point(0, 0, HEART - 40, 0.5), -1));
  const at = (u, v, w = 0) => see(add(add(add(origin, x, u), y, v), cross(x, y), w));
  const [o, right, down] = [at(0, 0), at(1, 0), at(0, 1)];
  return { at, matrix: [right[0] - o[0], right[1] - o[1], down[0] - o[0], down[1] - o[1], o[0], o[1]], seen: s2(lin(104, 93, Math.abs(beside(0)))) };
}
function onChest(c, see, torso, chest, tone) {
  const { at, matrix, seen } = chestField(see, torso);
  if (seen <= 0) return;
  c.save();
  c.globalAlpha *= seen;
  chest(c, { at, matrix, tone });
  c.restore();
}

// ── head ──
function headParts(pose, tone, look) {
  const { see, torso, head } = pose;
  const helmet = outlineOf(see, stack(head, HELMET));
  const ears = [-1, 1].map((one) => {
    const at = (out) => head.at(one * out, 2, -4);
    return { near: at(100)[2], disc: tubeOf(see, at(82), at(120), [[0, 40], [38, 42]], [0, 7]), face: see.faces(at(120), head.way(one, 0, 0)) > 0.05 && tubeOf(see, at(119), at(121), [[0, 32], [2, 32]]) };
  }).sort((a, b) => a.near - b.near);
  const ear = (c, { disc, face }) => {
    shell(c, disc, tone, { girth: 20, colour: mixHex(tone.base, tone.dark, 0.7) });
    if (face) shell(c, face, tone, { girth: 27, colour: mixHex(tone.base, tone.dark, 0.35) });
  };
  /** An ear comes out of the helmet, its outer edge first */
  const outside = ({ disc, near }) => {
    const { x, y } = boxOf(disc);
    const [dx, dy] = [x - see(head.origin)[0], y - see(head.origin)[1]];
    const long = Math.hypot(dx, dy) || 1;
    return partly((c) => ear(c, ears.find((one) => one.disc === disc)), lin(-4, 52, near - head.origin[2]), straight([x, y], [(46 * dx) / long, (46 * dy) / long]));
  };
  const glass = visorLine(see, head);
  const part = {
    kind: 'head', lines: [helmet, ...ears.map(({ disc }) => disc)], glass,
    paint(c) {
      ears.forEach((one) => ear(c, one));
      shell(c, helmet, tone, { girth: 96 });
      if (glass) visor(c, see, head, helmet, tone, look);
      ears.filter(({ near }) => near > head.origin[2] - 4).forEach((one) => outside(one)(c));
    },
  };
  const near = nearOf(pose);
  const beside = head.origin[2] - torso.at(0, -180, 0)[2];
  return between(part, near - 5, near + 6 + Math.max(0, beside), s2(lin(-90, -50, beside))).map((one) => ({ ...one, group: 'head' }));
}

const VISOR = 58; // degrees to each side
/** The outline of the dark glass, grow units wider. null = out of sight */
function visorLine(see, head, grow = 0) {
  const { on, sees } = skinOf(see, head, HELMET);
  if (!sees(0, VISOR)) return null;
  const bend = (value) => Math.sign(value) * Math.abs(value) ** 0.6;
  return soften(hull(Array.from({ length: 60 }, (_, i) => {
    const [u, v] = [bend(Math.cos((i / 60) * 2 * Math.PI)), bend(Math.sin((i / 60) * 2 * Math.PI))];
    return on(0, (mix(61, 47, (v + 1) / 2) + grow) * u, 4 + (50 + grow) * v - 6 * (1 - u * u));
  })));
}
/** The dark glass, warm eyes or thinking dots in it */
function visor(c, see, head, helmet, tone, look) {
  const line = visorLine(see, head);
  const skin = skinOf(see, head, HELMET);
  const { x, y, wide, high } = boxOf(line);
  form(c, helmet, null, (q) => {
    q.globalAlpha *= lin(90 + VISOR, 78 + VISOR, Math.abs(skin.beside(0)));
    lit(q, visorLine(see, head, 5), mixHex(tone.dark, SHELL.joint, 0.35), fall(0, y - high, 0, y - high * 0.2, tone.dark, 0.6, 0), fall(0, y + high * 1.12, 0, y + high * 0.6, tone.light, 0.55 * Math.max(tone.l, tone.r), 0));
    form(q, line, SHELL.visor, sh(x + wide * 0.2, y + high, x - wide * 0.1, y - high * 0.6, '#1d2c78', 0.6), sh(x - wide, y - high * 0.4, x - wide * 0.55, y - high * 0.2, '#3a4fae', 0.35 * tone.l), look.reflect && ((e) => {
      const [m, a, b] = [skin.on(0, 0, 0), skin.on(0, 6, 0), skin.on(0, 0, 10)];
      e.transform((a[0] - m[0]) / 10.6, (a[1] - m[1]) / 10.6, (b[0] - m[0]) / 10, (b[1] - m[1]) / 10, m[0], m[1]);
      look.reflect(e, { w: 172, h: 104 });
    }));
    dots(q, see, head, look);
  });
}
/** What looks out of the glass: two warm points = a person is inside, three cyan ones = software thinks */
export function dots(c, see, head, { eyes = 0, think = 0, t = 0 }) {
  const { on, beside } = skinOf(see, head, HELMET);
  if (think > 0) {
    for (const k of [-1, 0, 1]) {
      const beat = 0.5 + 0.5 * Math.sin(5.2 * t - 1.1 * (k + 1));
      const [x, y] = on(0, k * 19, 4 - 5 * beat);
      const here = think * lin(88, 74, Math.abs(beside(0) + k * 19));
      if (here <= 0) continue;
      halo(c, x, y, 30, SOFTWARE.base, 0.8 * here * (0.4 + 0.6 * beat));
      form(c, (q) => q.arc(x, y, 6.4, 0, 7), rgba(SOFTWARE.lit, here * (0.35 + 0.65 * beat)));
    }
  }
  for (const one of eyes > 0 ? [-1, 1] : []) {
    const here = eyes * lin(88, 72, Math.abs(beside(0) + one * 24)); // round the edge it goes out softly
    if (here <= 0) continue;
    const [m, a, b] = [on(0, one * 24, 2), on(0, one * 24 + 8, 2), on(0, one * 24, 16)];
    halo(c, m[0], m[1], 54, PERSON.base, 0.55 * here, { grain: 0.2 });
    c.save();
    c.transform((a[0] - m[0]) / 13.6, (a[1] - m[1]) / 13.6, (b[0] - m[0]) / 14, (b[1] - m[1]) / 14, m[0], m[1]);
    form(c, (q) => q.arc(0, 0, 13, 0, 7), rgba(P.g0, here), orb(3, 9, 15, PERSON.base, 0.6 * here));
    c.restore();
  }
}

// ── arms ──
function armParts(pose, { cover, body, belly, thighs = [] }, arm, tone, far) {
  const { see, torso } = pose;
  const { side: one, shoulder, elbow, wrist } = arm;
  const [middle, near] = [torso.at(0, -180, 0)[2], nearOf(pose)];
  // His shoulder turns away behind his chest. What hangs lower goes by its own place.
  const shown = lin(-0.42, -0.1, one * torso.axes[0][2]);
  const ahead = (z) => Math.max(shown * s2(lin(-26, 6, z - middle)), s2(lin(20, 60, z - middle)));
  const lap = 48 * liftOf(pose, pose.legs[one < 0 ? 0 : 1]); // a hand on its thigh lies on top of it
  const layer = (part, z, rank, share, lift = 0) => between(part, Math.min(z, near - 6) + 0.1 * rank, near + 1 + lift + Math.max(0, z - middle) + 0.1 * rank, share, edge);
  // Pointing at us the upper arm lies in front of its ball, otherwise it comes out from under it. Where that changes, it has just let go of the ball: then nobody sees the change.
  const toUs = see.faces(shoulder, norm(add(elbow, shoulder, -1)));
  const inFront = toUs > 0.25;
  const start = inFront ? mix(73, 50, s2(lin(0.25, 0.7, toUs))) : mix(56, 73, s2(lin(-0.1, 0.25, toUs)));
  const ball = outlineOf(see, [[shoulder, 64]]);
  const sleeve = tubeOf(see, shoulder, elbow, [[start, 40], [start + 34, 38]]);
  const upper = tubeOf(see, shoulder, elbow, [[start + 7, 42], [106, 43], [145, 40], [170, 37]], [10, 16]);
  const joint = outlineOf(see, [[elbow, 34]]);
  const fore = tubeOf(see, elbow, wrist, [[0, 42], [44, 53], [84, 52], [134, 43], [158, 38]], [26, 12]);
  const cuff = outlineOf(see, [[mix3(elbow, wrist, 0.9), 29], [add(wrist, arm.along, 4), 24]]);
  const { behind, before } = handLines(arm, see);
  // Where his arm comes round from behind, the edge of his body draws back from it until it lies free
  const [ox, oy] = norm([...along(see, torso.at(0, 0, 0), torso.at(one * 74, 0, 0)), 0]);
  const inmost = Math.min(...[[shoulder, 66], [elbow, 54], [wrist, 60], [add(wrist, arm.along, 100), 44]].map(([point, girth]) => {
    const [x, y] = see(point);
    return x * ox + y * oy - girth;
  }));
  const back = Math.max(0, Math.max(...cover.map(([x, y]) => x * ox + y * oy)) - inmost);
  const edge = drawnBack(cover, [-back * ox, -back * oy]);
  const fromBelow = s2(lin(0.15, 0.5, see.faces(shoulder, torso.way(0, 1, 0)))) * lin(0, 0.3, shown); // then the ball hides more of it
  const lifted = tone.close ? add(shoulder, torso.at(one * SHOULDER[0], SHOULDER[1] - WAIST, 0), -1) : [0, 0, 0]; // so far a raised arm has taken its ball along
  const cup = outlineOf(see, [[add(torso.at(one * (mix(170, 97, shown) - 80 * fromBelow), SHOULDER[1] - WAIST + 3, 2), lifted), mix(63, 46, shown)]]); // seen from the far side the socket is a dark band over the ball
  const band = (c) => form(c, tone.close ? outlineOf(see, [[shoulder, 65.6]]) : ball, null, (q) => rubber(q, cup, tone)); // from near by it also covers the lit edge of the ball
  const upperZ = mix(shoulder[2], elbow[2], 0.62);
  const foreZ = mix(elbow[2], wrist[2], 0.5);
  const handZ = add(wrist, arm.along, 46)[2];
  const upperAhead = Math.max(shown, ahead(upperZ));
  // The end of his forearm that lies next to his body decides whether it passes in front of it. What hangs beside his body goes along with the upper arm.
  const axis = see(torso.at(0, -180, 0))[0];
  const beside = (point) => Math.abs(see(point)[0] - axis);
  const free = (point) => upperAhead * s2(lin(130, 185, beside(point))) * s2(lin(-130, -50, point[2] - middle)); // … unless it reaches away from us round his body
  const inner = beside(elbow) < beside(wrist) ? elbow : wrist;
  const foreAhead = Math.max(ahead(mix(foreZ, inner[2], 0.7)), free(inner));
  // Forearm and hand lie on what comes before them, unless they point away from us. Where they are in space decides on which side of his legs they pass.
  const foreToUs = see.faces(elbow, norm(add(wrist, elbow, -1)));
  const foreOver = s2(lin(-0.55, -0.2, foreToUs)); // on the way it comes over the upper arm from the wrist to the elbow
  const [armZ, armRank] = inFront ? [Math.max(upperZ, shoulder[2]), 3] : [Math.min(upperZ, shoulder[2], foreOver > 0 ? foreZ : Infinity), 0.5];
  const [below, above] = [[Math.min(foreZ, armZ), -1], [Math.max(foreZ, armZ), 5]];
  const [forearmZ, foreRank] = foreOver > 0 ? above : below;
  const lapBelow = clamp(Math.max(0, armZ - middle) - Math.max(0, below[0] - middle), 0, lap); // … but not on top of an elbow that is nearer to us
  const [cuffZ, cuffRank] = foreOver < 1 ? below : above; // always under the forearm
  const handToUs = see.faces(wrist, arm.along);
  const [palmZ, handRank] = handToUs > -0.2 ? [Math.max(handZ, forearmZ), foreRank + 1] : [Math.min(handZ, cuffZ), cuffRank - 1];
  /** The rubber of a joint creeps over the end of the pad beside it, share by share, so that no order changes from one picture to the next */
  const creep = (over, line, point, [dx, dy], share) => (c) => {
    if (share > 0) form(c, (q) => over.forEach((pad) => trace(q, pad)), null, partly((q) => rubber(q, line, tone), share, straight(see(point), [dx, dy])));
  };
  const reachOf = (from, to, long) => norm([...along(see, from, to), 0.01]).map((value) => value * long);
  const elbowOver = creep([upper], joint, elbow, reachOf(shoulder, elbow, 36), s2(lin(-0.15, 0.55, toUs)) * s2(lin(-0.35, 0, foreToUs)));
  const cuffOver = creep([...behind, ...before], cuff, wrist, reachOf(wrist, add(wrist, arm.along, 30), -34), s2(lin(0.3, -0.2, handToUs)));
  const elbowAhead = Math.max(ahead(elbow[2]), free(elbow));
  const forePart = { kind: 'shell', lines: [fore], paint: (c) => shell(c, fore, tone, { along: along(see, elbow, wrist), girth: 54, far, steps: [under(see, mix3(elbow, wrist, 0.06), mix3(elbow, wrist, 0.36), tone)] }) };
  const parts = [
    [{ kind: 'joint', lines: [sleeve], paint: (c) => rubber(c, sleeve, tone) }, armZ, armRank - 0.3, upperAhead],
    [{ kind: 'shell', lines: [upper], paint: (c) => shell(c, upper, tone, { along: along(see, shoulder, elbow), girth: 47, far, steps: [under(see, mix3(shoulder, elbow, 0.4), mix3(shoulder, elbow, 0.68), tone)] }) }, armZ, armRank, upperAhead],
    [{ kind: 'shell', lines: [ball], paint: (c) => shell(c, ball, tone, { girth: 66, far }) }, shoulder[2], 1, shown],
    [{ kind: 'joint', lines: [joint], paint: (c) => rubber(c, joint, tone) }, armZ, armRank - 0.1, elbowAhead],
    [{ kind: 'joint', lines: [], paint: elbowOver }, armZ, armRank + 0.1, elbowAhead],
    [{ kind: 'joint', lines: [cuff], paint: (c) => rubber(c, cuff, tone) }, cuffZ, cuffRank - 0.5, foreAhead, foreOver < 1 ? lapBelow : lap],
    ...(foreOver < 1 ? [[forePart, ...below, foreAhead, lapBelow]] : []),
    ...(foreOver > 0 ? [[foreOver < 1 ? { ...forePart, paint: partly(forePart.paint, foreOver, straight(see(mix3(elbow, wrist, 0.5)), reachOf(elbow, wrist, 130))) } : forePart, ...above, foreAhead, lap]] : []),
    [{
      kind: 'hand', whole: !!arm.holds, lines: [...behind, ...before],
      paint(c) {
        drawPads(c, behind, tone, far);
        drawHeld(c, arm, see, { tone });
        drawPads(c, before, tone, far);
        cuffOver(c);
      },
    }, palmZ, handRank, Math.max(ahead(handZ), free(wrist)), handToUs > -0.2 && foreOver > 0 ? lap : lapBelow],
  ];
  // What lies in front of his body throws its shadow on it, the further away the deeper
  const [towards, lower] = [tone.l < tone.r ? -1 : 1, 0.75];
  const thrown = [[upper, upperZ, upperAhead], [fore, foreZ, foreAhead], [Object.assign([...behind, ...before].flat(), { pads: [...behind, ...before] }), handZ, Math.max(ahead(handZ), free(wrist))]];
  const shade = {
    near: near + 0.7, kind: 'shade', lines: [],
    paint: (c) => form(c, (q) => [body, belly, ...thighs].forEach((line) => trace(q, line)), null, (q) => {
      for (const [line, z, share] of thrown) {
        const away = 13 + 0.16 * clamp(z - middle - 90, 0, 260);
        const along = ([x, y]) => [x + towards * away, y + lower * away];
        const pads = tone.soft && line.pads?.map((pad) => wound(pad.map(along))); // soft: a hand throws the shadow of a hand, finger by finger, not of the hull round it
        form(q, pads ? (z) => pads.forEach((pad) => trace(z, pad)) : hull(line).map(along), rgba(tone.dark, 0.62 * share * (1 - 0.6 * tone.night)));
      }
    }),
  };
  return [
    shade,
    ...parts.flatMap((part) => layer(...part)),
    ...(shown < 1 ? between({ kind: 'joint', lines: [cup], paint: band }, near - 5.2, near + 1.15 + Math.max(0, shoulder[2] - middle), shown, edge) : []),
  ].map((part) => ({ ...part, group: one < 0 ? 'left' : 'right' }));
}

/** The same outline, always wound the same way: then many of them make one shape without holes */
const wound = (line) => (line.reduce((sum, [x, y], i) => { const [a, b] = line[(i + 1) % line.length]; return sum + x * b - a * y; }, 0) < 0 ? [...line].reverse() : line);

/** All his parts from back to front, for the skeleton of one pose and the options of giant() */
export function partsOf(pose, options) {
  const { see, torso } = pose;
  const tone = tones(options);
  const middle = torso.at(0, -180, 0)[2];
  const farOf = (z) => 0.62 * s2(lin(30, 170, middle - z)); // what lies on the side away from us is darker
  const chest = outlineOf(see, stack(torso, TORSO));
  const [dx, dy] = along(see, torso.at(0, 0, 0), torso.at(0, 500, 0));
  const cover = hull([...chest, ...chest.map(([x, y]) => [x + dx, y + dy])]); // what his chest and everything below it can hide of an arm
  const legs = pose.legs.flatMap((leg) => legParts(pose, leg, tone, farOf(leg.hip[2])));
  const thighs = options.close ? legs.filter(({ kind }) => kind !== 'joint').flatMap(({ lines }) => lines) : [];
  const parts = [
    ...legs,
    ...trunkParts(pose, chest, tone, options.chest, options.throat),
    ...headParts(pose, tone, options),
    ...pose.arms.flatMap((arm) => armParts(pose, { cover, body: chest, belly: outlineOf(see, stack(pose.pelvis, HIPS)), thighs }, arm, tone, farOf(arm.shoulder[2]))),
  ];
  return parts.filter(({ group }) => !options.only || options.only.includes(group)).sort((a, b) => a.near - b.near);
}
