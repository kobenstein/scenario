// What the pictures of part 2a (2.01 to 2.30) share: sheets, one camera, arms, light on walls and floors. The things themselves live in one file per place, lib/s2a_*.mjs.
// numbers and keepsakes for the other parts stand at the end of lib/s2a_numbers.mjs and are passed on here.
import {
  canvas, clamp, form, H, halo, handShape, limb, memo, mix, mixHex, plate, rgba, sh, shading, W,
} from '../../../../bausatz/index.mjs';

export { keepsakes, numbers } from './s2a_numbers.mjs';

// ── sheets: a picture that is cut or moved as a whole is painted on one of these first ──
const SHEETS = Array.from({ length: 4 }, () => canvas());
/** Paints draw(ctx) on sheet number i and returns it, ready for drawImage. Valid until the same number is used again */
export function sheet(i, draw) {
  const [picture, ctx] = SHEETS[i];
  ctx.reset();
  draw(ctx);
  return picture;
}

/** A way into the next shot. start and end are the seconds at which it leaves and lands */
export const way = (lead, dur, draw) => ({
  k: 'fn', lead, dur, fn: (ctx, u, before, after, t, s) => draw(ctx, u, { before, after, t, s, start: s.b - lead, end: s.b - lead + dur }),
});

// ── small geometry ──
export const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
/** The whole picture and a little more, as a path */
export const ALL = box(-60, -60, W + 120, H + 120);
export const turnBy = ([x, y], angle, [cx, cy] = [0, 0]) => [
  cx + (x - cx) * Math.cos(angle) - (y - cy) * Math.sin(angle), cy + (x - cx) * Math.sin(angle) + (y - cy) * Math.cos(angle),
];
/** Convex outline around points */
export function hull(points) {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list) => {
    const line = [];
    for (const p of list) {
      while (line.length > 1) {
        const [a, b] = line.slice(-2);
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
        line.pop();
      }
      line.push(p);
    }
    return line.slice(0, -1);
  };
  return [...half(sorted), ...half(sorted.reverse())];
}

/**
 * A camera that looks down on a floor. World: X right, Y up, Z towards us, in units of the picture.
 * at = the world point that sits at px on the screen, k = px per unit there, up = degrees the lens stands above the floor (0 = eye level, 90 = straight down), far = units from the lens to `at`
 * Returns see([X, Y, Z]) → [x, y, k at that depth, depth towards us]
 */
export function eye({ at = [0, 0, 0], px = [960, 540], k = 100, up = 40, far = 30 }) {
  const [cos, sin] = [Math.cos((up * Math.PI) / 180), Math.sin((up * Math.PI) / 180)];
  const see = ([X, Y, Z]) => {
    const [x, y, z] = [X - at[0], Y - at[1], Z - at[2]];
    const depth = y * sin + z * cos;
    const near = far / Math.max(0.06 * far, far - depth);
    return [px[0] + k * near * x, px[1] - k * near * (y * cos - z * sin), k * near, depth];
  };
  return { see, up, cos, sin, k };
}

// ── light on surfaces ──
/** A wall or a floor lit from one spot [x, y] in px of the plate. reach = px until the light is down to a third, flat < 1 squashes it, low = what is left in the dark. stops as in plate() */
export const litPlate = (key, w, h, [cx, cy], reach, stops, { flat = 1, low = 0.05, high = 0.95, power = 1.5, grain = 0.3, seed = 0, more = null } = {}) => memo(`2a ${key}`, () => plate(w, h, (x, y) => (
  0.85 * (low + (high - low) * Math.exp(-((Math.hypot(x - cx, (y - cy) / flat) / reach) ** power))) + (more ? more(x, y) : 0)
), stops, { grain, seed }));

/** A soft dark spot that ties a thing to the ground it stands on */
export const contact = (ctx, x, y, r, colour = '#04080c', a = 0.7, flat = 0.28) => halo(ctx, x, y, r, colour, a, { flat, grain: 0.2, op: 'source-over' });

/** Darkness over the whole picture, 0..1 */
export const dim = (ctx, a, colour = '#050a12') => {
  if (a > 0.003) form(ctx, ALL, rgba(colour, Math.round(a * 200) / 200));
};

// ── arms ──
const [UPPER, FORE, PALM] = [156, 142, 22];
/**
 * An arm for a figure with arms: 'none', in units of the body (1000 = its height, feet at 0, 0): from the shoulder to a palm at [x, y], the elbow finds its place.
 * Shoulders: from the side [14, −764] far and [−10, −762] near, from the front [±98, −768]. bend −1 | 1 = to which side the elbow points, rim −1 | 1 = side of the light
 * far = behind the body · turn = rotation of the hand, else it follows the forearm · sleeve 0..1 = how much of the forearm is covered · before(c) paints what lies in the hand, under the fingers
 */
export function arm(ctx, look, shoulder, [x, y], { far = false, bend = 1, rim = 1, thumb = -1, turn = null, lit = 0.8, shade = 0.8, cuff = 30, held = null, handLook = look } = {}) {
  const [coat, light, dark] = look.coat;
  const [dx, dy] = [x - shoulder[0], y - shoulder[1]];
  const long = Math.hypot(dx, dy) || 1;
  const reach = clamp(long - PALM, Math.abs(UPPER - FORE) + 6, UPPER + FORE - 2);
  const wrist = [shoulder[0] + (dx / long) * reach, shoulder[1] + (dy / long) * reach];
  const angle = Math.atan2(dy, dx) + bend * Math.acos(clamp((UPPER ** 2 + reach ** 2 - FORE ** 2) / (2 * UPPER * reach), -1, 1));
  const elbow = [shoulder[0] + UPPER * Math.cos(angle), shoulder[1] + UPPER * Math.sin(angle)];
  const forearm = Math.atan2(wrist[1] - elbow[1], wrist[0] - elbow[0]);
  const palm = [wrist[0] + PALM * Math.cos(forearm), wrist[1] + PALM * Math.sin(forearm)];
  const drawHand = () => {
    held?.(ctx, palm, turn ?? forearm);
    handShape(ctx, handLook, ...palm, turn ?? forearm, rim, 1, thumb);
  };
  if (far) drawHand();
  const outline = limb([shoulder, elbow, wrist], [48, 45, cuff]);
  const side = (rim > 0 ? Math.max : Math.min)(...outline.map(([px]) => px));
  form(ctx, outline, far ? mixHex(coat, dark, 0.6) : coat, ...shading(look,
    sh(shoulder[0] - rim * 70, elbow[1] + 30, shoulder[0] + rim * 40, elbow[1] - 50, dark, shade),
    sh(side + rim * 8, elbow[1] - 40, side - rim * 46, elbow[1] + 6, light, far ? 0.5 * lit : lit)));
  if (!far) drawHand();
  return { elbow, wrist, palm, angle: forearm };
}
/** Between two palm positions on a bow, so that a hand swings instead of sliding */
export const swing = ([ax, ay], [bx, by], u, deep = 0) => {
  const lift = 4 * u * (1 - u) * deep;
  return [mix(ax, bx, u) + lift * Math.sign(by - ay || 1) * 0.4, mix(ay, by, u) + lift];
};
