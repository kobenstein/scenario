// Things that carry a meaning through the whole film: your lunch box (your job), the golden spring (the surprise), the remote control (somebody steers), the golden trail (what only bodies know).
// x, y = where they stand (middle of the foot), w = width in px, lamp = [x, y] in the picture.
import { clamp, even, form, halo, limb, mix, mixHex, P, s2, scaled, sh, spline, trace } from '../../../../bausatz/index.mjs';
import { label } from './lettering.mjs';
import { along, capsule, lampFor, matter, oval, part, plank, put } from './matter.mjs';
import { GOLD, IRON } from './kitchen.mjs';

const far = (x, y) => [x - 600, y - 900];

// ── the lunch box ──
/** Paint of the boxes. Yours is yellow. The others belong to other people */
export const BOX = {
  yours: matter('#eeb033', '#ffe597', '#9a5a26', '#fffbe2'),
  plum: matter('#7a4a78', '#e0a0a4', '#352252', '#ffe0c8'),
  slate: matter('#4e5c96', '#aab6ea', '#1f2858', '#eef2ff'),
  petrol: matter('#23616f', '#8ed0cf', '#0f2c48', '#e4fbff'),
  lilac: matter('#9a90cc', '#ece4fb', '#4c4488', '#ffffff'),
  apricot: matter('#d98a63', '#ffd9a8', '#7a3f56', '#fff2dc'),
  indigo: matter('#343c8c', '#8f9ae0', '#141a52', '#dfe6ff'),
  cream: matter('#e4d7c2', '#fffaf0', '#8f7fb4', '#ffffff'),
};
const LID_SHUT = even([[-51, -56, 1], [-49, -72], [-38, -83], [-14, -87], [14, -87], [38, -83], [49, -72], [51, -56, 1]], 90, 0.4);
/**
 * A lunch box from the front, seen a little from above. w = width in px, it is 0.87 w high without the handle.
 * open 0..1 = the lid swings up and back · inside(ctx) = what is seen above the rim, in units of 100 = w, origin in the middle of the opening, drawn between the back and the front of the box
 * light = one of BOX · tag = text on a small tag on its front · mark(ctx) = own sign on the front in the same units, origin in the middle of the front · dents 0..1 = battered · angle, lift = it jumps · buckles false = none · handle
 */
export function lunchbox(ctx, x, y, w, { open = 0, light = BOX.yours, lamp, inside = null, tag = null, mark = null, dents = 0, angle = 0, lift = 0, squash = 0, shadow = 0.4 } = {}) {
  const size = w / 100;
  const at = lampFor(lamp ?? far(x, y), x, y - lift, size, angle);
  const metal = matter('#c9bfe0', '#ffffff', '#5a5292', '#ffffff');
  if (shadow) {
    ctx.save();
    ctx.globalAlpha *= shadow * (1 - 0.5 * clamp(lift / w));
    form(ctx, oval([x - Math.sign(at[0] || 1) * 10 * size, y], 56 * size, 5 * size), '#070a22');
    ctx.restore();
  }
  scaled(ctx, x, y - lift, size, (c) => {
    c.scale(1 + 0.12 * squash, 1 - 0.16 * squash);
    const swing = open * 1.9; // radians, 0 = shut
    const hinge = -63;
    if (open > 0.001) {
      if (open < 0.62) { // the grip goes up and over with the lid until the lid hides it
        const flat = 1 - s2(clamp((open - 0.1) / 0.52));
        const top = -63 - 34 * Math.sin(swing) - 17 * Math.cos(swing);
        const bow = [[-15, 4], [-13, -12], [0, -15], [13, -12], [15, 4]].map(([gx, gy]) => [gx, top + gy * flat]);
        part(c, limb(spline(bow, 20), [2.4, 3.4, 4, 3.4, 2.4].map((wide) => wide * mix(0.5, 1, flat)), 40), IRON, at, { edge: 0.16 });
      }
      // the lid from inside, standing up behind the box
      const rise = Math.sin(Math.min(swing, Math.PI / 2)) * 34 - Math.max(0, swing - Math.PI / 2) * 6;
      const thick = Math.cos(swing) * 28;
      const outline = even([[-50, hinge, 1], [-50, hinge - rise * 0.6], [-44, hinge - rise - Math.max(0, thick) * 0.4], [0, hinge - rise - Math.max(2, thick * 0.6)], [44, hinge - rise - Math.max(0, thick) * 0.4], [50, hinge - rise * 0.6], [50, hinge, 1]], 90, 0.4);
      part(c, outline, light, at, { edge: 0.04, dark: 0.7 });
      if (swing > 0.5) part(c, put(outline, [0, hinge * 0.1], 0, 0.9), { ...light, ground: light.dark, lit: light.ground }, at, { edge: 0 });
      form(c, plank(-49, hinge - 1, 98, 8.5, 1), mixHex(light.dark, '#0b0d2c', 0.6)); // the dark inside
      form(c, plank(-49, hinge - 1, 98, 3, 1), mixHex(light.dark, '#0b0d2c', 0.3));
      c.save();
      c.translate(0, hinge + 3);
      inside?.(c);
      c.restore();
    }
    const front = dents ? even([[-50, -56, 1], [-50, -30], [-50 + 5 * dents, -14], [-48, 0, 1], [-10, -1.5 * dents], [48, 0, 1], [50 - 3 * dents, -34], [50, -56, 1], [20, -56 + 3 * dents], [-20, -56]], 90, 0.4) : even([[-50, -56, 1], [-50, -5], [-45, 0], [45, 0], [50, -5], [50, -56, 1]], 90, 0.3);
    part(c, front, light, at, { edge: 0.03, wrap: 0.4, dark: 0.4 });
    form(c, front, null, (q) => { // pressed ribs, one above and one below
      for (const line of [-11, -45]) form(q, plank(-44, line, 88, 1.6, 0.8), light.dark);
      for (const line of [-9.6, -43.6]) form(q, plank(-44, line, 88, 0.8, 0.4), light.hot);
      if (dents) for (const [px, py, r] of [[-24, -30, 9], [29, -20, 7], [8, -47, 5]]) form(q, oval([px, py], r * dents, r * 0.7 * dents, 0.4), light.dark, sh(px - r, py - r, px + r, py + r, light.ground, 0.9));
    });
    if (open <= 0.001) {
      part(c, LID_SHUT, light, at, { edge: 0.05, wrap: 0.4 });
      form(c, plank(-51, -58, 102, 2.6, 1), light.dark);
      const grip = limb(spline([[-15, -86], [-13, -98], [0, -101], [13, -98], [15, -86]], 20), [2.4, 3.4, 4, 3.4, 2.4], 40);
      part(c, grip, IRON, at, { edge: 0.16 });
      for (const sign of [-1, 1]) part(c, plank(sign * 15 - 4, -89, 8, 5, 1.6), metal, at);
    }
    for (const sign of [-1, 1]) { // the two buckles: they snap down when the lid opens
      const fall = clamp(open * 6);
      part(c, plank(sign * 30 - 5, -52 + 3 * fall, 10, 9, 1.6), metal, at, { edge: 0.12 });
      if (fall < 1) part(c, plank(sign * 30 - 3.6, -63 + 11 * fall, 7.2, 13, 1.6), metal, at, { edge: 0.12 });
      else part(c, plank(sign * 30 - 3.6, -46, 7.2, 13, 1.6), metal, at, { edge: 0.12 });
    }
    if (mark) scaled(c, 0, -27, 1, mark);
    if (tag) {
      part(c, plank(-28, -37, 56, 20, 1.4), matter('#efe4cf', '#fffaf0', '#a99cc6', '#ffffff'), at, { edge: 0 });
      label(c, tag, 0, -22.6, { size: Math.min(14.5, 400 / tag.length / 3), color: P.ink, align: 'center', sp: 0.3 });
    }
  }, angle);
}
/** The lunch box straight from above, w = width in px, angle = turned */
export function lunchboxTop(ctx, x, y, w, { angle = 0, light = BOX.yours, lamp } = {}) {
  const size = w / 100;
  const at = lampFor(lamp ?? far(x, y), x, y, size, angle);
  const away = Math.hypot(...at) || 1;
  scaled(ctx, x, y, size, (c) => {
    form(c, put(plank(-50, -29, 100, 58, 8), [(-at[0] / away) * 14, (-at[1] / away) * 14]), '#0b0d2c');
    part(c, plank(-50, -29, 100, 58, 8), light, at, { edge: 0.04, wrap: 0.36 });
    part(c, plank(-42, -22, 84, 44, 8), light, at, { edge: 0.03, wrap: 0.5, dark: 0.3 });
    part(c, capsule([-17, 0], [17, 0], 4.2, 4.2), IRON, at, { edge: 0.18 });
    for (const sign of [-1, 1]) part(c, plank(sign * 30 - 5, 25, 10, 8, 2), matter('#c9bfe0', '#ffffff', '#5a5292', '#ffffff'), at);
  }, angle);
}

// ── the golden spring ──
export const COIL = { gold: GOLD, cyan: matter(P.c3, P.c1, P.c5, '#ffffff') };
/**
 * A thick coil spring from `a` to `b` (px), r = its radius in px. turns = number of coils, wire = thickness of the wire in px. Pressed together it keeps its coils, stretched they open.
 */
export function coil(ctx, a, b, r, { turns = 6, wire = r * 0.24, light = COIL.gold, lamp } = {}) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const at = lampFor(lamp ?? far(...a), ...a, 1, angle);
  const open = 0.24 + 0.1 * clamp(length / (turns * r)); // how round the coils look from the side
  const point = (share) => {
    const around = share * turns * 2 * Math.PI;
    return [share * length + r * open * Math.sin(around), -r * Math.cos(around)];
  };
  ctx.save();
  ctx.translate(...a);
  ctx.rotate(angle);
  const arcs = (first) => {
    for (let half = first; half < turns * 2; half += 2) {
      const points = Array.from({ length: 11 }, (_, i) => point(clamp((half + i / 10) / (turns * 2))));
      const material = first ? { ...light, ground: light.dark, lit: light.ground, hot: light.ground } : light;
      part(ctx, limb(points, [wire / 2, wire / 2, wire / 2], 34), material, at, { edge: 0.1, wrap: 0.36 });
    }
  };
  arcs(1); // the back halves first
  arcs(0);
  ctx.restore();
}
/** How long a spring is after it was let go at `start`: 0 = pressed, 1 = full length, it swings through twice */
export function coilOut(t, start, { freq = 2.6, damp = 4.2 } = {}) {
  const since = t - start;
  return since <= 0 ? 0 : 1 - Math.exp(-damp * since) * Math.cos(2 * Math.PI * freq * since);
}

// ── the remote control ──
const HULL = matter('#2b2f66', '#8d97dc', '#101440', '#ffe0a8');
/**
 * The remote control with its two levers, lying flat, seen from above. x, y = its middle, w = its length in px, angle 0 = lying across. back = it lies on its face and shows the battery case.
 * levers = [[x, y], [x, y]] −1…1 · lit = the small lamp · cover 0..1 = the lid of the case is shut · batteries = 0, 1 or 2 lie in it
 */
export function remote(ctx, x, y, w, { angle = 0, back = false, levers = [[0, 0], [0, 0]], lit = 0, cover = 0, batteries = 0, lamp, light = HULL } = {}) {
  const size = w / 100;
  const at = lampFor(lamp ?? far(x, y), x, y, size, angle);
  const away = Math.hypot(...at) || 1;
  const outline = even([[-50, -6], [-46, -17], [-30, -19], [0, -14.5], [30, -19], [46, -17], [50, -6], [47, 15], [38, 20], [24, 13], [0, 11], [-24, 13], [-38, 20], [-47, 15]], 130);
  scaled(ctx, x, y, size, (c) => {
    form(c, put(outline, [(-at[0] / away) * 5, (-at[1] / away) * 5]), '#070a22');
    part(c, outline, light, at, { edge: 0.05, wrap: 0.36 });
    if (back) {
      form(c, plank(-25, -10.5, 50, 19, 2), '#070a22', sh(0, 12, 0, -8, '#2a3170', 0.7));
      for (let i = 0; i < 2; i++) {
        const row = -5.6 + i * 9.4;
        form(c, plank(-23.4, row - 3.6, 46.8, 7.4, 3), '#141a4c');
        coil(c, [i ? 23 : -23, row], [i ? 17.5 : -17.5, row], 2.7, { turns: 3, wire: 0.9, lamp: at });
        if (batteries > i) battery(c, 0, row, 40, { flip: i === 1, lamp: at });
      }
      if (cover > 0.01) {
        const slid = 56 * (1 - cover);
        part(c, plank(-26 + slid, -11.5, 52, 21, 2.4), { ...light, ground: light.dark, lit: light.ground }, at, { edge: 0.04 });
        for (let i = 0; i < 4; i++) form(c, plank(14 + slid + i * 2.6, -5, 1.2, 8, 0.6), light.lit);
      }
      return;
    }
    levers.forEach(([lx, ly], i) => {
      const place = [i ? 29 : -29, -1];
      part(c, oval(place, 10), { ...light, ground: light.dark, lit: light.ground }, at, { edge: 0.06 });
      const tip = [place[0] + lx * 6, place[1] + ly * 6];
      part(c, capsule(place, tip, 3.6, 4), IRON, at);
      part(c, oval(tip, 6.4), light, at, { edge: 0.14 });
    });
    for (const [px, py] of [[-6, -4], [6, -4], [0, 3]]) part(c, oval([px, py], 2), GOLD, at);
    form(c, oval([0, -10.4], 1.3), mixHex('#4a3f80', P.g1, lit));
    if (lit > 0) halo(c, 0, -10.4, 14, P.g2, 0.9 * lit);
  }, angle);
}
/** A battery from the side, w = its length in px. flip = plus end on the left · turn = it rolls (radians): the stripe on it wanders */
export function battery(ctx, x, y, w, { angle = 0, flip = false, turn = 0, lamp } = {}) {
  const size = w / 100;
  const at = lampFor(lamp ?? far(x, y), x, y, size, angle, flip);
  scaled(ctx, x, y, size, (c) => {
    part(c, plank(48, -4, 6, 8, 1.6), matter('#c9bfe0', '#ffffff', '#5a5292', '#ffffff'), at);
    part(c, plank(-50, -10.5, 99, 21, 3), matter('#1d2358', '#6d78c4', '#090c2a', '#dfe6ff'), at, { edge: 0.1 });
    part(c, plank(14, -10.5, 35, 21, 3), GOLD, at, { edge: 0.1 });
    const stripe = Math.cos(turn);
    if (stripe > 0) form(c, plank(-42, -9 * Math.sin(turn) - 2.4 * stripe, 48, 4.8 * stripe, 1), P.cream);
  }, angle, flip);
}

// ── the golden trail ──
/**
 * The trail a human hand leaves in the air: a soft golden ribbon through `points` (px). from and to 0..1 = the piece of it that glows now, w = its width in px. Only for people, never for machines.
 */
export function trail(ctx, points, { from = 0, to = 1, w = 14, alpha = 1, colour = P.g1, glow = P.g3, smooth = true } = {}) {
  if (to <= from || alpha <= 0) return;
  const line = smooth ? spline(points, Math.max(40, points.length * 10)) : points;
  const last = line.length - 1;
  const at = (share) => {
    const position = clamp(share) * last;
    const i = Math.min(last - 1, Math.floor(position));
    return along(line[i], line[i + 1], position - i);
  };
  const count = 48;
  const piece = Array.from({ length: count + 1 }, (_, i) => at(mix(from, to, i / count)));
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = glow;
  const base = ctx.globalAlpha * alpha;
  const rings = 14;
  for (let i = 0; i < rings; i++) { // many faint strokes, so that no edge shows
    ctx.globalAlpha = base * 0.075;
    ctx.lineWidth = w * (1.2 + 7 * (1 - i / (rings - 1)) ** 1.7);
    ctx.beginPath();
    trace(ctx, piece, false);
    ctx.stroke();
  }
  ctx.restore();
  ctx.save();
  ctx.globalAlpha *= alpha;
  form(ctx, limb(piece, [w * 0.12, w * 0.4, w * 0.5, w * 0.5, w * 0.42], 90), colour);
  ctx.restore();
}
