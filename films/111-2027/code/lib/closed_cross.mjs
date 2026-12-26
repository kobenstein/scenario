// The real sign for a closed runway: an X made of lamps on a frame, here as high as a house. It lies on its back behind the frame, and two rams push it up.
// It stands in front of any camera of eye.mjs, seen from the front or at an angle, as long as its lamps look at us. Without a camera: crossOnScreen().
import { circlePts, clamp, form, halo, limb, mix, mixHex, orb, P, rgba, sh, withUnit } from '../../../../bausatz/index.mjs';
import { eye, outline, place, together } from './eye.mjs';
import { box } from './solid.mjs';

// ── its own measures: the X itself is 10 units high, from the tips below to the tips above ──
const HINGE = 1.5; // height of the axle it turns on
const MIDDLE = 5; // from the axle to where the beams cross
const BEAM = { long: 6.95, half: 0.7, thick: 0.66 }; // half its length, half its width, its thickness
/** Number of lamps on each of the four arms, not counting the one in the middle */
export const ARM_LAMPS = 6;
const LAMP = { r: 0.47, step: 1.1 };
/** Angles of the four arms on the front, from its upright line, clockwise: upper right, lower right, lower left, upper left */
const ARMS = [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4];
const STEEL = { front: '#2b3188', edge: '#8d95ea', side: '#171c60', deep: '#0d1146', under: '#0a0d3a' };

/**
 * Where the X stands. to([out, up, right]) → screen, in units of the X, out = the way its lamps look · from = the lens in the same measures
 * front(u, v, w) = a place on its front: u up from the axle, v to the right, w out of the front · lens = the camera seen from the front, [u, v, w]
 */
function standing(see, { at, turn, high, up }) {
  const size = high / 10;
  const where = place({ at: [at[0], 0, at[1]], heading: -(Math.PI / 2 + turn), size });
  const put = ([out, height, right]) => where.put([out, height, -right]);
  const lens = where.local(see.at);
  const from = [lens[0], lens[1], -lens[2]];
  const angle = mix(0.045, Math.PI / 2, clamp(up, 0, 1.06));
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  const front = (u, v, w = 0) => [-cos * u + sin * w, HINGE + sin * u + cos * w, v];
  const to = (point) => see(put(point));
  return { size, put, to, from, front, lens: [-cos * from[0] + sin * (from[1] - HINGE), from[2], sin * from[0] + cos * (from[1] - HINGE)] };
}

/** One beam as a frame of its own: [out of the front, along the beam, across it], and the lens in these measures */
function beamFrame({ to, front, lens }, angle) {
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  const [u, v] = [lens[0] - MIDDLE, lens[1]];
  return {
    on: ([w, along, across]) => to(front(MIDDLE + along * cos - across * sin, along * sin + across * cos, w)),
    from: [lens[2], u * cos + v * sin, v * cos - u * sin],
  };
}

/** A place on the X on the screen: arm 0 … 3 (upper right, lower right, lower left, upper left), share 0 = the middle … 1 = the tip. Returns [x, y, px per metre] */
export function onCross(see, { at = [0, 0], turn = 0, high = 12, up = 1 } = {}, arm = 0, share = 0) {
  const stands = standing(see, { at, turn, high, up });
  const along = share * BEAM.long;
  const [x, y, k] = stands.to(stands.front(MIDDLE + along * Math.cos(ARMS[arm]), along * Math.sin(ARMS[arm]), 0));
  return [x, y, k];
}

/** Draws in the plane of the front, (along, across) = the middle, one unit = one unit of the X */
function onFront(ctx, on, size, along, across, out, draw) {
  const [o, a, b] = [on([out, along, across]), on([out, along + 0.4, across]), on([out, along, across + 0.4])];
  if (Math.min(o[3], a[3], b[3]) < 0.02) return;
  const axes = [(a[0] - o[0]) / 0.4, (a[1] - o[1]) / 0.4, (b[0] - o[0]) / 0.4, (b[1] - o[1]) / 0.4];
  if (Math.abs(axes[0] * axes[3] - axes[1] * axes[2]) < 0.05 * (o[2] * size) ** 2) return; // from the edge there is nothing to see
  withUnit(Math.max(Math.hypot(axes[0], axes[1]), Math.hypot(axes[2], axes[3])), () => {
    ctx.save();
    ctx.transform(...axes, o[0], o[1]);
    draw(ctx);
    ctx.restore();
  });
}

const EMBER = '#d9803a';
/** A colour on its way from dark to lit: it glows amber first, never grey. share 0..1 */
function warming(dark, bright, share) {
  if (share <= 0.45) return mixHex(dark, EMBER, share / 0.45);
  return mixHex(EMBER, bright, (share - 0.45) / 0.55);
}

/** One lamp on the front: a round housing with a glass, lit 0 = dark … 1 = full */
function lampOn(ctx, on, size, along, lit) {
  const share = Math.round(clamp(lit) * 12) / 12;
  const r = LAMP.r;
  const disc = (reach) => (c) => c.arc(0, 0, reach * r, 0, 7);
  const ring = warming('#6a73d2', '#ffd98e', 0.9 * share);
  const glass = warming('#1d2369', '#ffe9b4', share);
  onFront(ctx, on, size, along, 0, 0.06, (c) => {
    form(c, disc(1.2), STEEL.under);
    form(c, disc(1.08), ring, sh(r, -r, -0.5 * r, 0.5 * r, mixHex('#262c80', '#a8582c', share), 0.9));
    form(c, disc(0.86), glass,
      share < 1 && sh(-r, 0.7 * r, 0.1 * r, -0.2 * r, '#7f88e4', 0.8 * (1 - share)),
      share > 0 && orb(0, 0, 0.95 * r, '#ffffff', share));
  });
}

/** The light in the air: around each lamp, and around the whole X */
function shine(ctx, stands, lights, strength) {
  const mean = lights.reduce((sum, { lit }) => sum + lit, 0) / lights.length;
  if (mean <= 0 || strength <= 0) return;
  const [x, y, k] = stands.to(stands.front(MIDDLE, 0, 0));
  halo(ctx, x, y, 13 * k * stands.size, '#d9785c', 0.36 * strength * mean, { grain: 0.3 });
  for (const { along, frame, lit } of lights) {
    if (lit <= 0) continue;
    const [lx, ly, near] = frame.on([0.2, along, 0]);
    halo(ctx, lx, ly, 2.1 * near * stands.size, '#ffb765', 0.8 * lit * strength, { grain: 0 });
    halo(ctx, lx, ly, 0.95 * near * stands.size, '#fff4d2', 0.75 * lit * strength, { grain: 0 });
  }
}

/** The frame on the ground: a heavy beam with two blocks, four long feet, the rams behind the X */
function frameBehind(ctx, stands, rim) {
  const { to, front, from, size } = stands;
  const bar = (a, b, wide, tone, lit) => {
    const [p, q] = [to(a), to(b)];
    if (Math.min(p[3], q[3]) < 0.05) return;
    const [w0, w1] = [wide * p[2] * size, wide * q[2] * size];
    const across = [-(q[1] - p[1]), q[0] - p[0]].map((value) => value / (Math.hypot(q[0] - p[0], q[1] - p[1]) || 1));
    form(ctx, limb([p, [mix(p[0], q[0], 0.5), mix(p[1], q[1], 0.5)], q].map(([x, y]) => [x, y]), [w0, mix(w0, w1, 0.5), w1], 6), tone, sh(p[0] - across[0] * w0 * 1.1, p[1] - across[1] * w0 * 1.1, p[0] + across[0] * w0 * 0.2, p[1] + across[1] * w0 * 0.2, lit, 0.8));
  };
  for (const side of [-1, 1]) { // the feet that reach away from us
    box(ctx, to, from, [[-4.6, 0], [0, 0.34], side > 0 ? [4.2, 4.8] : [-4.8, -4.2]], { out: STEEL.side, right: STEEL.side, left: STEEL.side, top: '#5a62c4' });
    box(ctx, to, from, [[-5.3, -4.3], [0, 0.22], [side * 4.5 - 0.75, side * 4.5 + 0.75]], { out: STEEL.deep, right: STEEL.deep, left: STEEL.deep, top: '#4a52b4' });
  }
  for (const side of [-1, 1]) { // the rams: a thick cylinder, and a bright rod that comes out of it
    const [foot, head] = [[-3.7, 0.5, side * 1.5], front(4.1, side * 1.5, -BEAM.thick)];
    const long = Math.hypot(head[0] - foot[0], head[1] - foot[1]);
    const until = Math.min(0.92, 2.7 / long);
    const middle = foot.map((value, i) => mix(value, head[i], until));
    bar(middle, head, 0.13, '#c9d0ff', '#ffffff');
    bar(foot, middle, 0.27, '#232978', rim[0]);
  }
  for (const side of [-1, 1]) bar(front(0.1, side * 2.5, -BEAM.thick), front(MIDDLE, side * 0.15, -BEAM.thick), 0.2, STEEL.side, rim[0]); // two struts carry the middle
  bar(front(0.12, -4.7, -0.3), front(0.12, 4.7, -0.3), 0.24, '#20267a', STEEL.edge); // the axle
}
function frameBefore(ctx, stands, rim, lit) {
  const { to, from } = stands;
  const warm = (corner) => mixHex(corner, '#c98a5c', Math.round(0.55 * lit * 12) / 12);
  const down = (hex, alpha = 0.9, share = 0.95) => (q) => sh(q[3][0], q[3][1], mix(q[3][0], q[0][0], share), mix(q[3][1], q[0][1], share), hex, alpha);
  const side = (which) => (which === (rim[1] > 0 ? 'right' : 'left') ? [mixHex(STEEL.front, rim[0], 0.55), down(STEEL.side, 0.8)] : [STEEL.side, down(STEEL.deep)]);
  box(ctx, to, from, [[-1.1, 0.9], [0.5, 1.02], [-4.1, 4.1]], { out: [warm(STEEL.front), down(STEEL.deep)], right: side('right'), left: side('left'), top: warm('#7a83de') });
  for (const x of [-1, 1]) {
    box(ctx, to, from, [[0, 4], [0, 0.34], [x * 4.5 - 0.3, x * 4.5 + 0.3]], { out: STEEL.side, right: side('right'), left: side('left'), top: warm('#737cda') });
    box(ctx, to, from, [[3.5, 4.7], [0, 0.22], [x * 4.5 - 0.8, x * 4.5 + 0.8]], { out: [STEEL.side], right: side('right'), left: side('left'), top: warm('#99a1f0') });
    box(ctx, to, from, [[-1.3, 1.05], [0.1, 2.02], [x * 4.5 - 0.62, x * 4.5 + 0.62]], { out: [warm('#333a96'), down(STEEL.deep)], right: side('right'), left: side('left'), top: warm('#99a1f0') });
    const [hx, hy, hk] = to([1.06, HINGE, x * 4.5]);
    const r = 0.27 * hk * stands.size;
    form(ctx, circlePts(hx, hy, r, 24), '#aab2f4', sh(hx + r, hy + r, hx - 0.4 * r, hy - 0.4 * r, '#3b42a2', 0.9));
    form(ctx, circlePts(hx, hy, 0.4 * r, 14), STEEL.side);
  }
}

/** One of the two long beams. arm 0 = it leans to the right, 1 = to the left · warm 0..0.5 = how much of its own light lies on the steel */
function beam(ctx, { on, from }, arm, rim, warm) {
  const { long, half, thick } = BEAM;
  const lit = 2 * warm;
  const sunny = (arm === 0) === (rim[1] > 0) ? 'right' : 'left';
  const across = (hex, alpha, share) => (q) => sh(q[1][0], q[1][1], mix(q[1][0], q[0][0], share), mix(q[1][1], q[0][1], share), hex, alpha);
  const towards = (hex, alpha, share) => (q) => sh(q[0][0], q[0][1], mix(q[0][0], q[1][0], share), mix(q[0][1], q[1][1], share), hex, alpha);
  const flank = (which) => {
    if (which === sunny || (which === 'top' && sunny === 'right')) return [mixHex(rim[0], '#ffffff', 0.15), towards(STEEL.side, 0.6, 0.8)];
    return [which === 'right' ? STEEL.side : '#5e66ca'];
  };
  box(ctx, on, from, [[-thick, 0], [-long, long], [-half, half]], {
    out: [mixHex(STEEL.front, '#a4553a', 0.8 * lit), across(STEEL.deep, 0.85, 0.8), towards(mixHex(STEEL.edge, '#ffcf90', lit), 0.5, 0.35)],
    right: flank('right'), left: flank('left'), top: flank('top'), bottom: [STEEL.deep],
  });
  const strip = (a, b, tone, alpha) => { // the front has a raised edge on both sides
    const quad = [[-long, a], [long, a], [long, b], [-long, b]].map(([along, over]) => on([0.02, along, over]));
    if (quad.every((point) => point[3] > 0.05)) form(ctx, quad.map(([x, y]) => [x, y]), rgba(tone, alpha));
  };
  strip(-half, -half + 0.09, mixHex(STEEL.edge, '#ffdca4', lit), 0.95);
  strip(half - 0.07, half, mixHex('#4a52b8', '#d99a68', lit), 0.9);
}

/** The shadow of the X on the ground. ray = [x, y, z] the way the light goes (y < 0), in the world */
function shadowOf(ctx, see, stands, { ray, colour = '#0b0e34', a = 0.7 }) {
  if (a <= 0) return;
  const { put, front } = stands;
  const down = (point) => {
    const p = put(point);
    const far = -p[1] / ray[1];
    return see([p[0] + ray[0] * far, 0, p[2] + ray[2] * far]);
  };
  const beams = [ARMS[0], ARMS[1]].map((angle) => {
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
    const corner = (along, across, w) => front(MIDDLE + along * cos - across * sin, along * sin + across * cos, w);
    return outline([-1, 1].flatMap((end) => [-1, 1].flatMap((edge) => [0, -BEAM.thick].map((w) => down(corner(end * BEAM.long, edge * BEAM.half, w))))));
  });
  const block = outline([[-4.1, 4.1]].flatMap(([l, r]) => [l, r].flatMap((right) => [0.05, 1.9].map((height) => down([0, height, right * 1.2])))));
  form(ctx, together([...beams, block]), rgba(colour, a));
}

/**
 * The X. at = [x, z] of its foot, turn = how far it looks to our left (radians, 0 = straight at us), high = height of the X itself in metres (12 = a house, its frame adds a sixth)
 * up 0..1 = 0 it lies on its back … 1 it stands · lit 0..1 = its lamps, or a function(arm, n) → 0..1 for each lamp: arm 0 … 3, n = 0 in the middle … ARM_LAMPS at the tip
 * glow 0..1 = how much light goes out from it · rim = [colour of the sky's light on its edges, 1 = it comes from the right | −1 = from the left]
 * cast = null or { ray: [x, y, z], colour, a }: its shadow on the ground, ray = the way the light goes
 */
export function closedCross(ctx, see, { at = [0, 0], turn = 0, high = 12, up = 1, lit = 0, glow = 1, rim = ['#ef9f8e', 1], cast = null } = {}) {
  const stands = standing(see, { at, turn, high, up });
  if (stands.to([0, 0, 0])[3] < 0.5) return;
  const light = typeof lit === 'function' ? lit : () => lit;
  const frames = ARMS.map((angle) => beamFrame(stands, angle));
  const lights = [{ along: 0, frame: frames[0], lit: clamp(light(0, 0)) }];
  frames.forEach((frame, arm) => {
    for (let n = 1; n <= ARM_LAMPS; n++) lights.push({ along: n * LAMP.step, frame, lit: clamp(light(arm, n)) });
  });
  const mean = lights.reduce((sum, one) => sum + one.lit, 0) / lights.length;
  const warm = Math.round(0.5 * mean * 12) / 12;

  if (cast) shadowOf(ctx, see, stands, cast);
  if (mean > 0) {
    const [fx, fy, k] = stands.to([3, 0, 0]);
    halo(ctx, fx, fy, 13 * k * stands.size, P.amber, 0.6 * mean * glow, { flat: 0.24, grain: 0.35 });
  }
  frameBehind(ctx, stands, rim);
  for (const arm of [1, 0]) beam(ctx, frames[arm], arm, rim, warm); // two long beams, one over the other
  onFront(ctx, frames[0].on, stands.size, 0, 0, 0.03, (c) => { // the plate that holds the beams together
    const plate = Array.from({ length: 8 }, (_, i) => { const a = ((i + 0.5) / 8) * 2 * Math.PI; return [1.02 * Math.cos(a), 1.02 * Math.sin(a)]; });
    form(c, plate, mixHex('#3a419e', '#9a6a62', warm), sh(1, -1, -0.4, 0.4, STEEL.deep, 0.85));
    for (let i = 0; i < 8; i++) { const a = (i / 8) * 2 * Math.PI; form(c, circlePts(0.78 * Math.cos(a), 0.78 * Math.sin(a), 0.07, 10), '#9aa2f2'); }
  });
  for (const { along, frame, lit: own } of lights) lampOn(ctx, frame.on, stands.size, along, own);
  frameBefore(ctx, stands, rim, mean);
  shine(ctx, stands, lights, glow);
}

/**
 * The same X without a camera: (x, y) = the ground under its middle on the screen, tall = px from there to its upper tips
 * turn = how far it looks to our left, below 0..1 = 0 we see it from the height of its middle … 1 from the ground, everything else as in closedCross()
 */
export function crossOnScreen(ctx, x, y, tall, { turn = 0, below = 0.8, ...options } = {}) {
  const [high, far] = [12, 60];
  const top = (high / 10) * (HINGE + 10);
  const f = (tall / top) * far;
  const height = mix(6, 1, below);
  const see = eye({ at: [0, height, -far], f, cx: x, cy: y - (height * f) / far });
  closedCross(ctx, see, { ...options, turn, high });
}
