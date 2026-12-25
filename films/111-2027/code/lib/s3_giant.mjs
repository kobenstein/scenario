// The biggest plane of all: 265 metres long, seventeen round windows on its side, and in every window a letter.
// Like lib/plane.mjs it is made of solid parts, so that any camera can look at it: directions [ahead, up, right], origin over the wing. One unit is 4.4 metres.
import { circlePts, clamp, form, halo, lin, mix, mixHex, orb, P, rgba, sh } from '../../../../bausatz/index.mjs';
import { facing, outline, outOfPicture, together } from './eye.mjs';
import { turbineInto } from './machine.mjs';
import { type } from './s3_teile.mjs';

/** One letter for every window of the plane */
export const WORD = 'SUPERINTELLIGENCE';
const R = 4.2;
/** The tube from the nose to the tail: [ahead, radius, up] */
const TUBE = [
  ...Array.from({ length: 12 }, (_, i) => {
    const q = (1 - i / 11) * (Math.PI / 2);
    return [16.6 + 9.4 * Math.sin(q), Math.max(0.05, R * Math.cos(q)), -1.1 * Math.sin(q) ** 2];
  }),
  ...Array.from({ length: 12 }, (_, i) => {
    const back = i / 11;
    return [-29 - 19 * back, R * (1 - 0.88 * back ** 1.5), 3.1 * back ** 1.5];
  }),
];
const hullAt = (ahead) => {
  const i = clamp(TUBE.findIndex(([a]) => a <= ahead), 1, TUBE.length - 1);
  const [[a0, r0, u0], [a1, r1, u1]] = [TUBE[i - 1], TUBE[i]];
  const share = clamp((ahead - a0) / (a1 - a0));
  return [mix(r0, r1, share), mix(u0, u1, share)];
};
/** Point on the skin. angle 0 = its right side, π = its left side, which we see */
const skin = (ahead, angle, more = 0) => {
  const [radius, up] = hullAt(ahead);
  return [ahead, up + (radius + more) * Math.sin(angle), (radius + more) * Math.cos(angle)];
};
/** Where window i is, 0 = the S behind the nose */
export const paneAhead = (i) => 13.4 - 2.5 * i;
const PANE = { r: 1.06, angle: Math.PI + 0.05 };
const TONE = { side: '#626dd2', light: '#c5caff', shade: '#2a3192', deep: '#12164f', under: '#1a1f6c', wing: '#262c86', warm: '#c0708f' };
const round = ([ahead, radius, up], count = 26) => Array.from({ length: count }, (_, i) => {
  const angle = (i / count) * 2 * Math.PI;
  return [ahead, up + radius * Math.sin(angle), radius * Math.cos(angle)];
});

/** Cuts a flat shape in the world off where it comes too close to the lens, then draws it on the screen */
export function inFront(see, points, near = 1) {
  const seen = points.map((p) => [p, see(p)[3]]);
  const kept = [];
  seen.forEach(([p, deep], i) => {
    const [q, other] = seen[(i + 1) % seen.length];
    if (deep >= near) kept.push(p);
    if (deep >= near !== other >= near) {
      const share = (near - deep) / (other - deep);
      kept.push(p.map((value, axis) => mix(value, q[axis], share)));
    }
  });
  return kept.map((p) => see(p));
}

/** The engine that hangs under a wing: its axis [up, right], from the intake backwards [ahead, radius] */
export const ENGINES = [{ up: 1.75, right: 14, ahead: 8.4 }, { up: 2.4, right: 27.5, ahead: 2.4 }];
/** Radius of the disc in the intake, metres */
export const INTAKE = 1.72;
const NACELLE = [[0, 1.84], [-0.16, 1.99], [-0.45, 2.1], [-1, 2.21], [-1.8, 2.26], [-3, 2.24], [-4.2, 2.13], [-5.3, 1.92], [-6.3, 1.62], [-7.1, 1.27], [-7.6, 1]];

function engine(ctx, to, side, one, { t, k, from, turn, intake }) {
  const mid = one.right * side;
  const rings = NACELLE.map(([back, radius]) => round([one.ahead + back, radius, one.up], 32).map(([a, u, r]) => to([a, u, r + mid])));
  if (rings.some((ring) => ring.some((point) => point[3] < 0.6))) return;
  // the arm that holds it
  const arm = [[one.ahead - 0.6, one.up + 1.9], [one.ahead - 4.6, 3.6], [one.ahead - 9.5, 3.7], [one.ahead - 5.4, one.up + 1.4]].flatMap(([a, u]) => [to([a, u, mid + 0.35]), to([a, u, mid - 0.35])]);
  form(ctx, outline(arm), TONE.deep);
  const middle = to([one.ahead - 3, one.up, mid]);
  if (outOfPicture(ctx, middle[0], middle[1], 6 * middle[2])) return;
  const [top, foot] = [to([one.ahead - 3, one.up + 2.2, mid]), to([one.ahead - 3, one.up - 2.2, mid])];
  form(ctx, together(rings.slice(1).map((ring, i) => outline([...rings[i], ...ring]))), '#5a64ca', sh(foot[0], foot[1], mix(foot[0], top[0], 0.8), mix(foot[1], top[1], 0.8), TONE.deep, 1), sh(top[0], top[1], mix(top[0], foot[0], 0.45), mix(top[1], foot[1], 0.45), TONE.light, 0.95),
    sh(foot[0], foot[1] + 2, mix(foot[0], top[0], 0.16), mix(foot[1], top[1], 0.16), TONE.warm, 0.7));
  const c = to([one.ahead, one.up, mid]);
  if (from[0] > one.ahead + 0.5) {
    form(ctx, outline(rings[0]), '#1a2272');
    const axis = (point) => [point[0] - c[0], point[1] - c[1]];
    const [a, b] = [axis(to([one.ahead, one.up, mid - INTAKE])), axis(to([one.ahead, one.up + INTAKE, mid]))];
    if (intake && one === ENGINES[0] && side * from[2] > 0) intake(ctx, { x: c[0], y: c[1], a, b, r: INTAKE * c[2] });
    else turbineInto(ctx, c, a, b, { turn, blur: 0.65, lit: 0.85 });
  }
}

function wing(ctx, see, to, side, options) {
  const { from, flex } = options;
  const s = side;
  const tip = 5.4 + flex;
  // corners of its flat underside: root in front, tip in front, tip behind, root behind
  const under = [[6.6, 3.2, 2.7 * s], [-8.4, tip, 45 * s], [-11.6, tip, 45 * s], [-11, 3.2, 2.7 * s]];
  const belly = Array.from({ length: 9 }, (_, i) => { // the wing is thickest where it leaves the tube
    const along = (i + 1) / 10;
    return [mix(under[3][0], under[0][0], along), 3.2 - 0.62 * Math.sin(Math.PI * along ** 0.72) ** 0.8, 2.95 * s];
  });
  const flat = inFront(see, [...under, ...belly].map(options.put), 1.2);
  if (flat.length < 3) return;
  const upper = under.map(([a, u, r], i) => [a + [0.4, 0.1, 0, 0][i], u + [1.1, 0.25, 0.1, 0.4][i], r]);
  const body = outline([...flat, ...inFront(see, upper.map(options.put), 1.2)]);
  form(ctx, body, '#8f98ee', sh(body[0][0], 0, body[0][0] + 900, 0, TONE.light, 0.4));
  const at = (across, along) => { // across 0 = root … 1 = tip, along 0 = front … 1 = back
    const [a, b, c, d] = under;
    const front = a.map((v, i) => mix(v, b[i], across));
    const back = d.map((v, i) => mix(v, c[i], across));
    return front.map((v, i) => mix(v, back[i], along));
  };
  const [root, out] = [to(at(0, 0.5)), to(at(0.55, 0.5))];
  const [lead, trail] = [to(at(0.3, 0)), to(at(0.3, 1))];
  form(ctx, flat, TONE.wing, sh(root[0], root[1], mix(root[0], out[0], 0.6), mix(root[1], out[1], 0.6), TONE.deep, 0.95), sh(trail[0], trail[1], mix(trail[0], lead[0], 0.5), mix(trail[1], lead[1], 0.5), '#10134a', 0.75), sh(lead[0], lead[1], mix(lead[0], trail[0], 0.3), mix(lead[1], trail[1], 0.3), '#5a63c8', 0.6));
  const seam = (list, colour, alpha) => {
    const points = inFront(see, list.map(options.put), 1.2);
    if (points.length > 2) form(ctx, points, rgba(colour, alpha));
  };
  seam([at(0.03, 0.72), at(0.6, 0.72), at(0.6, 0.735), at(0.03, 0.735)], '#0c0f42', 0.8);
  seam([at(0.63, 0.74), at(0.95, 0.74), at(0.95, 0.76), at(0.63, 0.76)], '#0c0f42', 0.8);
  for (const across of [0.17, 0.34, 0.5, 0.72]) seam([at(across, 0.05), at(across + 0.004, 0.05), at(across + 0.004, 0.98), at(across, 0.98)], '#0c0f42', 0.55);
  for (const across of [0.13, 0.27, 0.43, 0.57]) seam([at(across, 0.7), at(across + 0.009, 0.74), at(across + 0.013, 0.86), at(across + 0.009, 1.03), at(across, 1.07), at(across - 0.004, 0.86)], '#343d9c', 1); // rails of the flaps
  const edge = inFront(see, [at(0, 0), at(1, 0), at(1, 0.02), at(0, 0.035)].map(options.put), 1.2);
  if (edge.length > 2) form(ctx, edge, '#aab2ff');
}

/**
 * see = a camera from eye.mjs, where = place(…) from eye.mjs
 * lit(i) → 0..1 = how much light is on in window i · turn = rotation of the engines · intake(ctx, { x, y, a, b, r }) draws something else in the first engine on our side
 * part 'behind' = only what lies behind the tube, 'all' = everything
 */
export function giant(ctx, see, where, { t = 0, lit = () => 1, turn = t * 7, intake = null } = {}) {
  const from = where.local(see.at);
  const to = (point) => see(where.put(point));
  const near = from[2] >= 0 ? 1 : -1;
  const k = to([-7, 0, R * near])[2];
  const flex = 0.25 * Math.sin(t * 1.3);
  const options = { put: where.put, from, flex, t, k, turn, intake };
  const wingAndEngines = (side) => {
    wing(ctx, see, to, side, options);
    for (const one of [...ENGINES].reverse()) engine(ctx, to, side, one, options);
  };
  const flatShape = (points, colour, ...steps) => {
    const seen = inFront(see, points.map(where.put), 1.2);
    if (seen.length > 2) form(ctx, seen, colour, ...steps);
    return seen;
  };
  // lamps
  const lamp = (point, colour, power, size = 1) => {
    const [x, y, px, deep] = to(point);
    if (deep < 2 || power <= 0) return;
    halo(ctx, x, y, Math.max(8, 1.7 * px * size), colour, power);
    form(ctx, circlePts(x, y, Math.max(2, 0.14 * px * size), 16), P.g0);
  };
  wingAndEngines(-near);
  lamp([-9.6, 5.5 + flex, -45.2 * near], near > 0 ? P.amber : '#8dffd6', 0.9);
  // from the front the nose covers the place where the near wing begins
  const beside = 0.766 * from[1] + 0.643 * Math.abs(from[2]) > R + 0.3;
  const nearWing = () => {
    // its front edge runs into the tube in a curve
    if (front > 13) {
      const deg = (value) => (near > 0 ? value : 180 - value) * (Math.PI / 180);
      const [start, bend, end] = [[7, 4.3, 2.7 * near], [8.1, 4.36, 2.06 * near], skin(13, deg(66), 0.02)];
      const curve = Array.from({ length: 13 }, (_, i) => {
        const q = i / 12;
        return start.map((value, axis) => (1 - q) ** 2 * value + 2 * q * (1 - q) * bend[axis] + q * q * end[axis]);
      });
      const along = Array.from({ length: 9 }, (_, i) => skin(mix(13, 6.6, i / 8), deg(mix(66, 48, i / 8)), 0.05));
      const [low, high] = [to(skin(8, deg(44))), to([8, 4.4, 2.2 * near])];
      flatShape([...curve, ...along], '#aab2ff', sh(low[0], low[1], mix(low[0], high[0], 0.85), mix(low[1], high[1], 0.85), '#7d88e6', 0.9));
    }
    wingAndEngines(near);
  };
  // tail: stabiliser on the far side, fin
  flatShape([[-38, 4.4, 2 * -near], [-46, 5.2, 13 * -near], [-48.4, 5.2, 13 * -near], [-46, 4.4, 1.2 * -near]], TONE.under);
  const [foot, top] = [to([-40, 4, 0]), to([-47, 15, 0])];
  flatShape([[-33, 4.6, 0], [-45, 15.5, 0], [-49.6, 15.5, 0], [-46.6, 3.4, 0]], P.g2, sh(foot[0], foot[1], mix(foot[0], top[0], 0.85), mix(foot[1], top[1], 0.85), '#8c4a2c', 0.85), sh(top[0] - 60, top[1], mix(top[0], foot[0], 0.4), mix(top[1], foot[1], 0.4), P.g0, 0.8));

  lamp([-49.6, 15.6, 0], P.c0, 0.9);

  // the tube
  const view = facing(from, R);
  const clear = ([, ring]) => ring.every((point) => point[3] > 1.5);
  const laid = (section) => [section[0], round(section).map(to)];
  const seenTube = TUBE.map(laid).filter(clear);
  if (seenTube.length && seenTube[0][0] < TUBE[0][0]) { // the lens is beside the tube: it begins right behind the lens
    for (let a = Math.min(from[0], TUBE[0][0]); a > seenTube[0][0]; a -= 0.8) {
      const cut = laid([a, ...hullAt(a)]);
      if (!clear(cut)) continue;
      seenTube.unshift(cut);
      break;
    }
  }
  const rings = seenTube.map(([, ring]) => ring);
  const front = seenTube.length ? seenTube[0][0] : -99; // so far forward the lens sees it
  const body = together(rings.slice(1).map((ring, i) => outline([...rings[i], ...ring])));
  if (!beside) nearWing();
  const places = [25.6, ...TUBE.map(([a]) => a).filter((a) => a < 25.6 && a > -47.8), ...[8, 0, -8, -16, -24], -47.8].sort((a, b) => b - a);
  const belt = (low, high, a0 = 26, a1 = -48) => {
    const part = view.part(low, high);
    if (!part) return [];
    const along = [...new Set([Math.min(a0, front), ...places])].filter((a) => a <= Math.min(a0, front) && a >= a1).sort((one, other) => other - one);
    const edge = (angle) => along.map((a) => to(skin(a, angle, 0.01)));
    return [...edge(part[0]), ...edge(part[1]).reverse()];
  };
  const deg = (value) => (near > 0 ? value : 180 - value) * (Math.PI / 180); // angles as on its right side
  const range = (a, b) => [Math.min(deg(a), deg(b)), Math.max(deg(a), deg(b))].map((v) => (near > 0 ? v : v));
  const [tailward, noseward] = [to([-24, 0, 0]), to([10, 0, 0])];
  const long = Math.hypot(noseward[0] - tailward[0], noseward[1] - tailward[1]) || 1;
  const [nx, ny] = [-(noseward[1] - tailward[1]) / long, (noseward[0] - tailward[0]) / long]; // across the tube on the screen
  const fade = (a, b, colour, alpha) => (c) => { // full colour at a, gone at b, both as angles over the middle of its side
    const points = belt(...range(a, b));
    if (points.length < 3) return;
    const [[x0, y0], [x1, y1]] = [to(skin(-7, deg(a))), to(skin(-7, deg(b)))];
    const far = (x1 - x0) * nx + (y1 - y0) * ny;
    form(c, points, null, sh(x0, y0, x0 + nx * far, y0 + ny * far, colour, alpha));
  };
  const flatBelt = (a, b, colour, a0, a1) => (c) => {
    const points = belt(...range(a, b), a0, a1);
    if (points.length > 2) form(c, points, colour);
  };
  /** A patch of the skin between two places and two angles, or null if it looks away from us */
  const patch = (a0, a1, low, high, steps = 6) => {
    if (Math.max(a0, a1) > front) return null;
    const mid = [(a0 + a1) / 2, (low + high) / 2 * (Math.PI / 180)];
    const [here, out] = [skin(...mid), skin(...mid, 1)];
    const lean = [skin(a0, mid[1]), skin(a1, mid[1])]; // the skin leans forward at the nose
    const slope = (Math.hypot(lean[0][1], lean[0][2]) - Math.hypot(lean[1][1], lean[1][2])) / (a0 - a1);
    const normal = [-slope, out[1] - here[1], out[2] - here[2]];
    if (normal.reduce((sum, value, axis) => sum + value * (from[axis] - here[axis]), 0) <= 0) return null;
    const edge = (a, angles) => angles.map((angle) => to(skin(a, angle * (Math.PI / 180), 0.01)));
    const angles = Array.from({ length: steps + 1 }, (_, i) => mix(low, high, i / steps));
    return [...edge(a0, angles), ...edge(a1, angles.toReversed())];
  };
  const rear = to([-48, 3, 0]);
  const waist = to([-22, 0, 0]);
  const nose = to([26, -1.1, 0]);
  const cheek = to([12, 0, 0]);
  // the more we look along the tube, the less we see of its belts: then the light simply comes from above and the glow of the town from below
  const headOn = Math.round(lin(0.75, 0.42, Math.hypot(from[1], from[2]) / Math.abs(from[0])) * 16) / 16;
  const [above, below] = [to([15, 4.4, 0]), to([15, -4.4, 0])];
  form(ctx, body, TONE.side,
    ...(headOn < 1 ? [flatBelt(-140, -44, TONE.shade), fade(-46, 6, TONE.shade, 1), flatBelt(-140, -89, TONE.deep), fade(-89, -20, TONE.deep, 1), flatBelt(-140, -104, TONE.warm), fade(-105, -62, TONE.warm, 0.95),
      fade(80, 26, TONE.light, 1), flatBelt(79, 100, TONE.light),
      flatBelt(-27, -22.5, P.g2, 22), fade(-28, -22, '#8c4a2c', 0.7),
      sh(rear[0], rear[1], waist[0], waist[1], TONE.shade, 0.75),
      sh(nose[0], nose[1], mix(nose[0], cheek[0], 0.75), mix(nose[1], cheek[1], 0.75), TONE.light, 0.45)] : []),
    ...(headOn > 0 ? [headOn < 1 && ((c) => form(c, body, rgba(TONE.side, headOn))),
      sh(below[0], below[1], mix(below[0], above[0], 0.85), mix(below[1], above[1], 0.85), TONE.deep, headOn),
      sh(below[0], below[1] + 4, mix(below[0], above[0], 0.24), mix(below[1], above[1], 0.24), TONE.warm, 0.9 * headOn),
      sh(above[0], above[1], mix(above[0], below[0], 0.6), mix(above[1], below[1], 0.6), TONE.light, headOn)] : []));
  for (const [low, high] of [[28, 56], [59, 88], [92, 121], [124, 152]]) { // cockpit
    const glass = patch(24.3 - Math.abs(90 - (low + high) / 2) / 46, 21.6 - Math.abs(90 - (low + high) / 2) / 60, low, high);
    if (glass) form(ctx, glass, '#0f1450', sh(glass[0][0], glass[0][1], glass.at(-1)[0], glass.at(-1)[1], P.c3, 0.75));
  }
  // seams that run round the tube, and two doors
  if (headOn < 1) for (const a of [17.4, 5, -9, -21, -31]) {
    if (a > front) continue;
    const points = [a, a - 0.09].flatMap((ahead, i) => {
      const [low, high] = [view.middle - view.half, view.middle + view.half];
      const arc = Array.from({ length: 15 }, (_, n) => to(skin(ahead, mix(low, high, n / 14), 0.01)));
      return i ? arc.reverse() : arc;
    });
    form(ctx, points, rgba('#171c62', 0.55));
  }
  for (const a of [16.6, -28.6]) {
    for (const side of [1, -1]) {
      const [low, high] = side > 0 ? [-19, 24] : [156, 199];
      const [frame, leaf] = [patch(a + 0.8, a - 0.8, low - 3, high + 3), patch(a + 0.7, a - 0.7, low, high)];
      if (!frame || !leaf) continue;
      form(ctx, frame, rgba('#171c62', 0.8));
      form(ctx, leaf, '#6f7ade', sh(leaf[side > 0 ? 0 : 6][0], leaf[side > 0 ? 0 : 6][1], leaf[side > 0 ? 6 : 0][0], leaf[side > 0 ? 6 : 0][1], TONE.shade, 0.7));
    }
  }
  // the word
  const angle = near > 0 ? Math.PI - PANE.angle : PANE.angle;
  for (let i = 0; i < WORD.length; i++) {
    const ahead = paneAhead(near > 0 ? WORD.length - 1 - i : i); // on its right side the word begins at the tail
    const [cx, cy, px, deep] = to(skin(ahead, angle));
    if (deep < 1 || ahead > front || (from[2] - near * R) * near <= 0 || outOfPicture(ctx, cx, cy, 3 * px)) continue;
    const [ax, ay] = to(skin(ahead + 0.3 * near, angle));
    const [bx, by] = to(skin(ahead, angle + (0.3 / R) * -near * (near > 0 ? 1 : -1) * -1));
    const axes = [(ax - cx) / 30, (ay - cy) / 30, (bx - cx) / 30, (by - cy) / 30];
    if (axes[3] < 0) { axes[2] *= -1; axes[3] *= -1; }
    if (axes[0] < 0) { axes[0] *= -1; axes[1] *= -1; }
    const level = clamp(lit(i));
    const pop = 1 + 0.16 * Math.sin(Math.PI * clamp(level * 1.2)) * (level < 1 ? 1 : 0);
    if (level > 0) halo(ctx, cx, cy, 2.7 * px, '#ffc873', 0.62 * level, { grain: 0.3 });
    ctx.save();
    ctx.transform(...axes, cx, cy);
    const disc = (radius) => (c) => c.arc(0, 0, 100 * radius, 0, 7);
    form(ctx, disc(1.36), '#7f89e6', sh(90, 110, -30, -40, '#2c339a', 0.9), sh(-90, -110, 10, 20, '#dfe2ff', 0.9));
    form(ctx, disc(1.14), '#141a5a');
    const glass = Math.round(level * 12) / 12;
    form(ctx, disc(PANE.r), mixHex('#1b2272', P.g2, glass), sh(0, 118, 0, -30, mixHex('#10144c', '#e08a3e', glass), 0.8), orb(-10, -34, 92, mixHex('#2e37a0', '#fff6cf', glass), 0.95));
    type(ctx, WORD[i], 0, 45, { size: 124 * pop, font: 'sans', weight: 800, align: 'center', color: mixHex('#3f4abf', '#191650', glass) });
    ctx.restore();
  }
  // where the wings grow out of the tube, its back swells
  const swell = Array.from({ length: 21 }, (_, i) => {
    const q = i / 20;
    const girth = Math.sin(Math.PI * q) ** 0.55;
    return { ahead: mix(11.5, -17, q), low: mix(86, 31, girth), more: 0.34 * girth };
  }).filter(({ ahead }) => ahead < front);
  const swells = swell.flatMap(({ ahead, low, more }) => {
    const part = facing(from, R + more).part(...range(low, 104));
    return part ? [(near > 0 ? part : part.toReversed()).map((angle) => to(skin(ahead, angle, more)))] : [];
  });
  if (swells.length > 3) {
    const [lower, upper] = [0, 1].map((side) => swells.map((slice) => slice[side]));
    const [base, crown] = [to(skin(-3, deg(34))), to(skin(-3, deg(92)))];
    form(ctx, [...lower, ...upper.toReversed()], '#7d88e6', sh(base[0], base[1], mix(base[0], crown[0], 0.7), mix(base[1], crown[1], 0.7), '#4a54bd', 0.9), sh(crown[0], crown[1], mix(crown[0], base[0], 0.5), mix(crown[1], base[1], 0.5), TONE.light, 0.95));
  }
  const stab = [[-39, 4.4, 2 * near], [-47, 5.2, 13 * near], [-49.4, 5.2, 13 * near], [-46.6, 4.4, 1.2 * near]];
  flatShape(stab, TONE.wing, sh(...to(stab[0]).slice(0, 2), ...to(stab[1]).slice(0, 2), TONE.deep, 0.8));
  if (beside) nearWing();
  lamp([-9.6, 5.5 + flex, 45.2 * near], near > 0 ? '#8dffd6' : P.amber, 0.95, 1.4);
  const beat = clamp(Math.sin(t * 4.4) * 2 - 0.9);
  lamp([-20, -4.35, 0], P.amber, beat, 0.9);
}
