// The little door in his chest: your front door in small, deep blue, two panels, spyhole, brass lever. It comes out of the smooth shell, lets light through and swings open.
import { form, halo, lin, mix, mixHex, P, rgba, s2, scaled, sh, type, xo } from '../../../../bausatz/index.mjs';
import { DOOR, PERSON, SHELL } from './look.mjs';
import { tones } from './robot_skin.mjs';

const W = 100; // units: the door is 100 wide
/** Its height for a width of 1 */
export const DOOR_RATIO = 1.73;
const TALL = W * DOOR_RATIO;
const [HALF, HIGH] = [W / 2, TALL / 2];
const RIM = 5; // the frame round it
const GAP = 4; // the gap under the leaf, high enough for two shoes

/**
 * The little door, also as large as the picture. (x, y) = its middle, w = width of the leaf, the leaf is w * DOOR_RATIO high.
 * seam 0..1 = it comes out of the smooth chest: first the joint runs round it, then the panels rise, then come its blue and its brass
 * open 0..1 · hinge = 'right' | 'left' · handle 0..1 = the lever is pressed · lever = its size, 1 as on a real door
 * light 0..1 = how much light burns behind it · shoes 0..1 = the shadows of two shoes in the gap under the leaf
 * inside(ctx, { w, h }) draws what is behind it, origin = middle of the threshold, only the opening shows it. Without it: a warm small room.
 * sign = text, or up to three of them [[text, share], …] on enamel strips, share 0..1 = the strip snaps in · label = name on a brass plate beside the door, with a small lamp over it
 * intercom 0..1 = beside the door hangs a loudspeaker, so many of its holes glow (null = none) · tone = tones() of the shell round it
 */
export function chestDoor(ctx, x, y, w, options = {}) {
  scaled(ctx, x, y, w / W, (c) => doorOn(c, (u, v) => [u, v], options));
}

/** The same door on a body that turns: at(x, y, out) → where a point of the door lies in the picture, out = towards the viewer. giant() uses it for `chest`. */
export function doorOn(c, at, { seam = 1, open = 0, hinge = 'right', handle = 0, light = 0, shoes = 0, inside = null, sign = null, label = null, intercom = null, lever = 1, tone = tones() } = {}) {
  const [joint, relief, blue, brass] = [[0, 0.45], [0.35, 0.62], [0.55, 0.9], [0.82, 1]].map(([from, to]) => Math.round(s2(lin(from, to, seam)) * 16) / 16);
  /** What stands out of the chest comes nearer to us and grows */
  const near = (x, y, out = 0) => at((x * 560) / (560 - out), (y * 560) / (560 - out), out).slice(0, 2);
  const box = (x0, y0, x1, y1) => [near(x0, y0), near(x1, y0), near(x1, y1), near(x0, y1)];
  const flat = (x, y, draw) => { // a flat drawing in units of the door at one spot of the chest
    const [o, a, b] = [near(x, y), near(x + 1, y), near(x, y + 1)];
    c.save();
    c.transform(a[0] - o[0], a[1] - o[1], b[0] - o[0], b[1] - o[1], o[0], o[1]);
    draw(c);
    c.restore();
  };
  const side = hinge === 'right' ? 1 : -1;

  if (light > 0) flat(0, 0, (q) => halo(q, 0, 20 * (1 - open), 150, PERSON.base, light * mix(0.3, 0.55, open) * blue));
  if (relief > 0) {
    c.save();
    c.globalAlpha *= lin(0, 0.3, relief); // it grows out of the shell, it does not lie on it from one picture to the next
    const frame = mixHex(tone.base, tone.dark, 0.9 * relief);
    form(c, box(-HALF - RIM, -HIGH - RIM, HALF + RIM, HIGH + GAP), mixHex(frame, SHELL.joint, 0.75 * blue));
    form(c, box(-HALF, -HIGH, HALF, HIGH + GAP), mixHex(tone.dark, SHELL.visor, relief));
    if (light > 0 || open > 0) opening(flat, { light, inside, open });
    const angle = open * 2.05;
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
    const outer = angle < Math.PI / 2 ? 1 : -1; // beyond a right angle we see the back of the leaf
    const onLeaf = (u, v, out = 0) => near(side * (HALF - u * cos + outer * out * sin), HIGH - v, u * sin + outer * out * cos);
    const toned = (dark, base, lit, share) => [dark, base, lit].map((colour, i) => mixHex(mixHex(tone.base, [tone.dark, tone.base, tone.light][i], 0.8 * relief), colour, share));
    leaf(c, onLeaf, { blue: toned(DOOR.dark, DOOR.base, DOOR.lit, blue), brass: toned(P.g4, P.g3, P.g1, brass), handle, lever, lamp: light * s2(lin(0.02, 0.3, open)) });
    if (light > 0) gap(c, flat, near, { light: light * blue, shoes, open });
    c.restore();
  }
  if (joint > 0 && blue < 1) seamLine(c, near, joint, tone, 1 - blue);
  if (label) namePlate(flat, -side * (HALF + 34), -42, label, light, tone);
  if (intercom !== null) speaker(flat, -side * (HALF + 34), 10, intercom, tone);
  if (sign) signs(flat, typeof sign === 'string' ? [[sign, 1]] : sign);
}

/** The leaf: at(u, v, out) = u from the hinge, v above the threshold. lamp = warm light that falls on it from the room when it stands open */
function leaf(c, at, { blue: [dark, base, lit], brass, handle, lever = 1, lamp }) {
  const quad = (u0, v0, u1, v1) => [at(u0, v1), at(u1, v1), at(u1, v0), at(u0, v0)];
  const across = (from, to, colour, alpha) => sh(...at(W * from, TALL / 2), ...at(W * to, TALL / 2), colour, alpha);
  const fromLeft = at(0, 0)[0] < at(W, 0)[0];
  const [bright, dim] = fromLeft ? [0, 1] : [1, 0]; // the light comes from the left
  form(c, quad(0, 0, W, TALL), base, across(dim, mix(dim, bright, 0.8), dark, 0.9), across(bright, mix(bright, dim, 0.5), lit, 0.6), lamp && across(0, 0.8, P.g2, 0.32 * lamp));
  const [EDGE, BEAD] = [14, 3];
  for (const [v0, v1] of [[12, 71], [83, 162]]) {
    const [u0, u1] = [EDGE, W - EDGE];
    const bar = (points, colour, alpha) => form(c, points.map((point) => at(...point)), rgba(colour, alpha));
    const upright = (u, inwards, colour, alpha) => bar([[u, v0], [u + inwards, v0 + BEAD], [u + inwards, v1 - BEAD], [u, v1]], colour, alpha);
    bar([[u0, v1], [u1, v1], [u1 - BEAD, v1 - BEAD], [u0 + BEAD, v1 - BEAD]], dark, 0.95);
    bar([[u0, v0], [u1, v0], [u1 - BEAD, v0 + BEAD], [u0 + BEAD, v0 + BEAD]], lit, 0.95);
    upright(bright ? u1 : u0, bright ? -BEAD : BEAD, dark, 0.85);
    upright(bright ? u0 : u1, bright ? BEAD : -BEAD, lit, 0.8);
    const field = quad(u0 + BEAD, v0 + BEAD, u1 - BEAD, v1 - BEAD);
    form(c, field, base, across(dim, bright, dark, 0.85), across(mix(bright, dim, 0.1), mix(bright, dim, 0.7), lit, 0.4), sh(...at(W / 2, v1), ...at(W / 2, mix(v1, v0, 0.24)), dark, 0.75), lamp && across(0, 0.7, P.g2, 0.3 * lamp));
  }
  const [shade, metal, shine] = brass;
  for (const v of [20, 88, 154]) form(c, quad(-1.4, v - 4.5, 1.6, v + 4.5), metal, sh(...at(1.6, v), ...at(-1.4, v), shade, 0.7));
  form(c, quad(W, 0, W + 2.4, TALL), lit); // the edge of the lock side
  // lever on its plate
  const [u, v, k] = [W - 7, 77, lever];
  form(c, quad(u - 2.4 * k, v - 12 * k, u + 2.4 * k, v + 7 * k), metal, sh(...at(u, v + 7 * k), ...at(u, v - 3 * k), shine, 0.8), sh(...at(u, v - 12 * k), ...at(u, v - 5 * k), shade, 0.8));
  const drop = 0.55 * handle;
  const arm = (reach, high) => at(u - k * (reach * Math.cos(drop) + high * Math.sin(drop)), v + k * (high * Math.cos(drop) - reach * Math.sin(drop)), 3);
  form(c, [arm(-1.8, 1.7), arm(12, 1.3), arm(13.6, 0.4), arm(13.4, -1), arm(12, -1.4), arm(-1.8, -1.7)], metal, sh(...arm(6, 1.8), ...arm(6, -0.6), shine, 0.9), sh(...arm(6, -1.8), ...arm(6, 0.2), shade, 0.8));
  round(c, at, u, v, 2.9 * k, metal, [shine, shade], 3);
  form(c, quad(u - 0.7 * k, v - 9.4 * k, u + 0.7 * k, v - 6.6 * k), P.ink);
  // spyhole
  round(c, at, W / 2, 124, 3.1, metal, [shine, shade]);
  round(c, at, W / 2, 124, 1.9, P.ink, [P.ultra, P.ink]);
}
/** A round piece on the leaf, lit from above left */
function round(c, at, u, v, radius, colour, [shine, shade], out = 0) {
  const ring = Array.from({ length: 28 }, (_, i) => at(u + radius * Math.cos((i / 28) * 2 * Math.PI), v + radius * Math.sin((i / 28) * 2 * Math.PI), out));
  form(c, ring, colour, sh(...at(u, v + radius, out), ...at(u, v, out), shine, 0.8), sh(...at(u, v - radius, out), ...at(u, v, out), shade, 0.8));
}

/** The joint runs from the threshold up on both sides until it meets over the door */
function seamLine(c, near, share, tone, alpha) {
  const way = [[0, HIGH + 1], [HALF, HIGH + 1], [HALF, -HIGH], [0, -HIGH]];
  const long = way.slice(1).reduce((sum, [x, y], i) => sum + Math.hypot(x - way[i][0], y - way[i][1]), 0);
  c.save();
  c.lineCap = 'round';
  for (const [shift, colour, width] of [[1, tone.light, 0.7], [0, tone.joint, 1.3]]) {
    c.strokeStyle = rgba(colour, alpha);
    c.lineWidth = width;
    for (const one of [-1, 1]) {
      let rest = share * long;
      c.beginPath();
      c.moveTo(...near(0, way[0][1] + shift));
      for (let i = 1; i < way.length && rest > 0; i++) {
        const [[ax, ay], [bx, by]] = [way[i - 1], way[i]];
        const step = Math.hypot(bx - ax, by - ay);
        const u = Math.min(1, rest / step);
        c.lineTo(...near(one * mix(ax, bx, u) + shift, mix(ay, by, u) + shift));
        rest -= step;
      }
      c.stroke();
    }
  }
  c.restore();
}

/** What we see through the open door */
function opening(flat, { light, inside, open }) {
  flat(0, HIGH + GAP, (c) => {
    const [w, h] = [W, 2 * HIGH + GAP];
    form(c, [[-w / 2, -h], [w / 2, -h], [w / 2, 0], [-w / 2, 0]], mixHex('#0b1030', P.g1, light), sh(0, 0, 0, -0.7 * h, P.g0, 0.9 * light), (q) => {
      if (open <= 0) return;
      q.globalAlpha *= s2(lin(0, 0.12, open)); // behind the first gap the room comes out of the dark
      if (inside) inside(q, { w, h });
      else room(q, w, h, light);
    });
  });
}
/** A small warm room: ceiling, back wall, the first steps of a staircase */
function room(c, w, h, light) {
  const shade = (colour, share) => mixHex('#0b1030', mixHex(P.g1, colour, share), light); // without light it is as dark as the ground of the opening
  form(c, [[-w / 2, -h], [w / 2, -h], [w / 2, -0.62 * h], [-w / 2, -0.84 * h]], shade(P.g2, 1), sh(w / 2, 0, -w * 0.2, 0, P.g3, 0.35 * light));
  form(c, [[w * 0.06, -0.12 * h], [w / 2, -0.12 * h], [w / 2, -0.06 * h], [w * 0.06, -0.06 * h]], shade(P.g2, 0.75));
  form(c, [[-w * 0.08, -0.06 * h], [w / 2, -0.06 * h], [w / 2, 0], [-w * 0.08, 0]], shade(P.g2, 1), sh(w / 2, 0, 0, 0, P.g3, 0.5 * light));
}

/** The bright gap under the closed leaf, with the shadows of two shoes, and its light on the frame below */
function gap(c, flat, near, { light, shoes, open }) {
  const closed = light * (1 - lin(0, 0.12, open));
  if (closed <= 0) return;
  flat(0, HIGH, (q) => {
    form(q, [[-HALF, 0], [HALF, 0], [HALF, GAP], [-HALF, GAP]], rgba(P.g0, closed), sh(-HALF, 0, -HALF * 0.4, 0, P.g2, 0.8 * closed), sh(HALF, 0, HALF * 0.4, 0, P.g2, 0.8 * closed));
    halo(q, 0, GAP / 2, 62, PERSON.base, 0.75 * closed, { flat: 0.2 });
    form(q, [[-HALF, GAP], [HALF, GAP], [HALF + RIM, GAP + 4], [-HALF - RIM, GAP + 4]], rgba(P.g2, 0.55 * closed), sh(0, GAP + 4, 0, GAP, SHELL.joint, 0.6));
    for (const one of shoes > 0 ? [-1, 1] : []) {
      const [inner, outer] = [one * 3.5, one * 16];
      form(q, (e) => {
        e.moveTo(inner, GAP);
        e.lineTo(inner, 1.4);
        e.quadraticCurveTo(inner, 0.1, one * 8, 0.1);
        e.lineTo(one * 12, 0.1);
        e.quadraticCurveTo(outer, 0.4, outer, 2.6);
        e.lineTo(outer, GAP);
        e.lineTo(one * 18, GAP + 4);
        e.lineTo(one * 3.2, GAP + 4);
        e.closePath();
      }, rgba('#1a1236', 0.94 * shoes));
    }
  });
}

/** A brass name plate with a small lamp over it */
function namePlate(flat, x, y, text, light, tone) {
  flat(x, y, (c) => {
    if (light > 0) halo(c, 0, 0, 44, PERSON.base, 0.7 * light, { flat: 0.8 });
    form(c, (q) => q.roundRect(-23, -8, 46, 17, 2.4), mixHex(P.g3, tone.dark, 0.5 * (1 - light)), sh(0, -8, 0, 5, P.g1, 0.25 + 0.6 * light), sh(0, 10, 0, 3, P.g4, 0.7));
    for (const one of [-1, 1]) form(c, (q) => q.arc(one * 19.6, 0.5, 1.1, 0, 7), P.g4);
    type(c, text, 0.4, 5, { size: 12.5, font: 'sans', weight: 700, sp: 1.1, align: 'center', color: P.g5 });
    form(c, (q) => q.roundRect(-1.2, -21, 2.4, 6, 1), P.g4);
    form(c, [[-4, -17], [4, -17], [8.5, -11.5], [-8.5, -11.5]], P.g3, sh(-8, 0, 2, 0, P.g1, 0.6));
    form(c, (q) => q.ellipse(0, -11.4, 6, 1.6, 0, 0, 7), mixHex(tone.dark, P.g0, light));
  });
}

/** A loudspeaker in the wall: rows of holes that light up one after the other */
function speaker(flat, x, y, share, tone) {
  flat(x, y, (c) => {
    form(c, (q) => q.roundRect(-19, -23, 38, 60, 5), mixHex(tone.base, tone.light, 0.35), sh(-19, 0, 0, 0, tone.light, 0.7 * tone.l), sh(19, 37, 2, 0, tone.dark, 0.85));
    form(c, (q) => q.roundRect(-15, -19, 30, 34, 3), SHELL.joint, sh(0, -19, 0, 2, SHELL.visor, 0.9));
    const [columns, rows] = [5, 6];
    for (let i = 0; i < columns * rows; i++) {
      const [hx, hy] = [-11 + (i % columns) * 5.5, -14.8 + Math.floor(i / columns) * 5.1];
      const glow = lin(i, i + 1.5, share * (columns * rows + 1.5));
      if (glow > 0) halo(c, hx, hy, 6, PERSON.base, 0.8 * glow);
      form(c, (q) => q.arc(hx, hy, 1.45, 0, 7), mixHex(SHELL.dark, P.g0, glow));
    }
    form(c, (q) => q.arc(0, 26, 5.4, 0, 7), P.g3, sh(-5, 21, 2, 28, P.g1, 0.8), sh(5, 32, 0, 25, P.g4, 0.8));
  });
}

/** Up to three enamel strips on the upper panel */
function signs(flat, list) {
  for (const [i, [text, share]] of list.entries()) {
    if (share <= 0) continue;
    const wide = 92;
    const size = Math.min(8.4, (wide - 14) / (0.68 * text.length));
    flat(0, -HIGH + 27 + i * 21 - 9 * (1 - xo(share)), (c) => {
      c.globalAlpha *= lin(0, 0.3, share);
      form(c, (q) => q.roundRect(-wide / 2 + 0.8, -7.4 + 1.6, wide, 16.4, 2.4), rgba(SHELL.visor, 0.5));
      form(c, (q) => q.roundRect(-wide / 2, -7.6, wide, 16.4, 2.4), P.cream, sh(-wide / 2, -8, -wide * 0.2, 0, '#ffffff', 0.7), sh(wide / 2, 9, wide * 0.15, 0, P.mist, 0.6));
      c.strokeStyle = DOOR.base;
      c.lineWidth = 0.9;
      c.beginPath();
      c.roundRect(-wide / 2 + 1.8, -5.8, wide - 3.6, 12.8, 1.4);
      c.stroke();
      type(c, text, 0, 0.6 + size * 0.36, { size, font: 'sans', weight: 700, sp: 0.04 * size, align: 'center', color: DOOR.dark });
    });
  }
}
