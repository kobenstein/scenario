// 4.06 and 4.11 to 4.13 · The chair of the head of the department. From behind you expect a person in it. Then it turns round, and a machine sits there.
import { art, circlePts, clamp, form, halo, limb, mix, orb, P, rgba, sh } from '../../../../bausatz/index.mjs';
import { outline, place } from './eye.mjs';
import { turbine } from './machine.mjs';
import { parallel } from './s4_hall.mjs';

/** In metres before `size`: half its width, its lower and upper end above the floor, how round its top is · the disc in it: [ahead of the middle, height], radius */
export const CHAIR = { half: 2.75, low: 0.9, high: 8.5, round: 2.5, disc: [0.65, 5.25], r: 2.2 };
/** He looks out of the window */
export const AWAY = Math.PI / 2;
/** He looks at us */
export const TO_US = 1.5 * Math.PI;

const UNIT = 100; // px of the pictures per metre
/** The outline of its back as [across, up], `inset` metres further in */
function arch(inset = 0) {
  const [half, low, high, round] = [CHAIR.half - inset, CHAIR.low + inset, CHAIR.high - inset, CHAIR.round - 0.8 * inset];
  const corner = (side) => Array.from({ length: 17 }, (_, i) => {
    const angle = side < 0 ? Math.PI - (i / 16) * (Math.PI / 2) : Math.PI / 2 - (i / 16) * (Math.PI / 2);
    return [side * (half - round) + round * Math.cos(angle), high - round + round * Math.sin(angle)];
  });
  return [[-half, low], ...corner(-1), ...corner(1), [half, low]];
}
const flatArch = (inset) => arch(inset).map(([across, up]) => [across * UNIT, -up * UNIT]);
const picture = (name, paint) => art(name, 620, 810, (c) => { c.translate(310, 880); paint(c); }, 1.8);
const layIn = (ctx, plate) => ctx.drawImage(plate, -310, -880, 620, 810);

/** Leather drawn in by buttons, inside the outline `inset` metres from the edge */
function buttoned(c, inset, wide, high, fold, puff) {
  c.save();
  c.beginPath();
  flatArch(inset).forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.clip();
  for (let row = 0; row < 9; row++) for (let column = -3; column <= 3; column++) {
    const [x, y] = [(column + (row % 2 ? 0.5 : 0)) * wide, -806 + row * high];
    for (const side of [-1, 1]) form(c, limb([[x, y], [x + side * wide * 0.25, y + high * 0.52], [x + side * wide * 0.5, y + high]], [3.6, 1.4, 3.6], 10), rgba(fold, 0.8));
    form(c, circlePts(x - 9, y - high * 0.36, wide * 0.31, 22), null, orb(x - 12, y - high * 0.44, wide * 0.36, puff, 0.4));
    form(c, circlePts(x, y, 7.5, 18), puff, sh(x + 7, y + 7, x - 5, y - 5, fold, 0.9));
  }
  c.restore();
}
/** Its back: dark leather with a light seam round it, like a large 0 */
const fromBehind = () => picture('chair from behind', (c) => {
  form(c, flatArch(0), '#3a2c86', sh(0, -230, 0, -820, '#170f4a', 0.9));
  form(c, flatArch(0.07), P.g1, sh(0, -260, 0, -780, '#8a5638', 0.9), sh(275, 0, 40, 0, '#c98a4a', 0.6));
  form(c, flatArch(0.21), '#35287e', sh(0, -240, 0, -760, '#150e45', 0.95), orb(-70, -750, 330, '#6a59c0', 0.75), sh(270, 0, 90, 0, '#150e45', 0.8));
  form(c, flatArch(0.6), rgba('#120b3c', 0.8));
  form(c, flatArch(0.63), '#3b2d88', sh(0, -240, 0, -720, '#181050', 0.95), orb(-60, -740, 290, '#7d6bd2', 0.75), sh(230, 0, 60, 0, '#181050', 0.75));
  buttoned(c, 0.63, 104, 92, '#120b3c', '#7b6ad0');
});
/** Its cushion, lit by the machine that sits in it */
const fromTheFront = () => picture('chair from the front', (c) => {
  form(c, flatArch(0), '#4a3a9c', sh(0, -230, 0, -780, '#1d1457', 0.9));
  form(c, flatArch(0.07), P.g1, sh(0, -260, 0, -780, '#8a5638', 0.85), sh(275, 0, 40, 0, '#c98a4a', 0.5));
  form(c, flatArch(0.21), '#4b3c9e', sh(0, -840, 0, -520, '#241a66', 0.8), orb(0, -525, 420, '#3f8fc0', 0.75));
  buttoned(c, 0.21, 84, 74, '#1a1150', '#9a8cf0');
});

/** Cuts the corners off an outline until it is round */
const softened = (points, rounds = 3) => (rounds === 0 ? points : softened(points.flatMap(([x, y], i) => {
  const [u, v] = points[(i + 1) % points.length];
  return [[0.75 * x + 0.25 * u, 0.75 * y + 0.25 * v], [0.25 * x + 0.75 * u, 0.25 * y + 0.75 * v]];
}), rounds - 1));
/** The parts at its sides, as an outline [ahead, up] */
const WING = softened([[-1.1, 4.1], [0.85, 4.05], [1.15, 5.2], [1.1, 6.9], [0.6, 8.1], [-1.1, 8.0]]);
const ARM = softened([[-1.2, 3.28], [1.75, 3.28], [2.05, 3.67], [1.75, 4.08], [-1.2, 4.14]]);
const SEAT = softened([[-2.35, 1.6], [2.35, 1.6], [2.5, 2.6], [2.1, 2.88], [-2.1, 2.88], [-2.5, 2.6]]);

/**
 * The chair with the machine in it, standing behind the desk (what lies below its seat is never seen). at = the point of the floor under it, size = how much larger than CHAIR
 * heading = where it looks (AWAY … TO_US, over the left) · disc = { turn, lit, bow 0..1 = he nods, paint(c) = on top of the disc, its radius is 500 there } · glow 0..1 = light of the machine round the chair while we see it from behind
 */
export function chair(ctx, camera, { at, size = 1, heading, turn, lit = 1, bow = 0, paint = null, glow = 1 }) {
  const where = place({ at, heading, size });
  const middle = [at[0], CHAIR.disc[1] * size, at[2]];
  const see = parallel(camera, middle);
  const to = (point) => see(where.put(point));
  const k = see(middle)[2] * size;
  const [forward, sideways] = [Math.sin(heading), -Math.cos(heading)]; // how far his front and his right side point away from us
  const leather = { side: '#46379a', face: '#54449f', light: '#a596f2', dark: '#1a1150' };
  /** A padded piece: its outline is pushed out from one end to the other, across the chair ('right') or along it ('ahead') */
  const pad = (points, [from, until], axis) => {
    const end = (share) => points.map(([p, up]) => to(axis === 'right' ? [p, up, share] : [share, up, p]));
    const [one, other] = [end(from), end(until)];
    const body = outline([...one, ...other]);
    const [xs, ys] = [body.map(([x]) => x), body.map(([, y]) => y)];
    const [l, r, t, b] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    form(ctx, body, leather.side, sh(0, b, 0, mix(b, t, 0.75), leather.dark, 0.75), sh(l, t, mix(l, r, 0.45), mix(t, b, 0.4), leather.light, 0.55), sh(r, 0, mix(r, l, 0.5), 0, leather.dark, 0.7));
    const near = (axis === 'right' ? sideways : forward) < 0 ? other : one;
    form(ctx, near, leather.face, sh(0, b, 0, mix(b, t, 0.7), leather.dark, 0.7), sh(0, t, 0, mix(t, b, 0.3), leather.light, 0.6));
  };
  function shell() {
    const [rear, front] = [-1.35, -0.6];
    form(ctx, outline([rear, front].flatMap((ahead) => arch().map(([across, up]) => to([ahead, up, across])))), '#3f3190', sh(0, to([0, 2.4, 0])[1], 0, to([0, 7.8, 0])[1], '#170f4a', 0.85));
    if (Math.abs(forward) < 0.03) return;
    const ahead = forward < 0 ? front : rear;
    const [ox, oy] = to([ahead, 0, 0]);
    const [ax, ay] = to([ahead, 0, forward < 0 ? -1 : 1]); // the picture is never mirrored
    const [ux, uy] = to([ahead, 1, 0]);
    ctx.save();
    ctx.transform((ax - ox) / UNIT, (ay - oy) / UNIT, (ox - ux) / UNIT, (oy - uy) / UNIT, ox, oy);
    layIn(ctx, forward < 0 ? fromTheFront() : fromBehind());
    ctx.restore();
  }
  function arm(side) {
    pad(ARM, side < 0 ? [-3.2, -2.45] : [2.45, 3.2], 'right');
    if (forward > -0.1) return;
    const [x, y] = to([1.93, 3.68, side * 2.825]); // a brass knob at its end
    form(ctx, (c) => c.ellipse(x, y, -forward * 0.23 * k, 0.23 * k, 0, 0, 7), P.g2, sh(x + 0.2 * k, y + 0.2 * k, x - 0.1 * k, y - 0.1 * k, '#7a4a24', 0.9), orb(x - 0.07 * k, y - 0.08 * k, 0.14 * k, P.g0, 0.9));
  }
  function machine() {
    const [ahead, up] = CHAIR.disc;
    const r = CHAIR.r * k;
    const [x, y0] = to([ahead, up, 0]);
    const y = y0 + 0.05 * r * bow;
    const back = to([ahead - 0.5, up, 0])[0] - x; // px from its front to its rear
    const thin = Math.max(0.05, Math.abs(forward));
    if (forward > 0 || thin < 0.985) { // its housing
      const ring = (shift) => circlePts(0, 0, r, 40).map(([px, py]) => [x + shift + px * thin, y + py]);
      form(ctx, outline([...ring(0), ...ring(back)]), '#0b3a55', sh(x + back - r * thin, y, x + back + r * thin * 0.4, y, P.c2, 0.7), sh(0, y + r, 0, y - 0.3 * r, P.c5, 0.9));
      if (forward > 0) return;
    }
    ctx.save();
    ctx.transform(thin, 0, 0, 1 - 0.045 * bow, x, y);
    turbine(ctx, 0, 0, r, { turn, blur: 0.3, lit, glow: 0.75 });
    if (paint) { ctx.scale(r / 500, r / 500); paint(ctx); }
    ctx.restore();
  }
  const behind = clamp(0.5 + 1.2 * forward) * glow;
  if (behind > 0) {
    const [x, y] = to([0.4, 5.7, 0]);
    halo(ctx, x, y, 5.6 * k, P.c2, 0.85 * behind, { grain: 0.3 });
    halo(ctx, x, y - 0.6 * k, 4.1 * k, P.c1, 0.6 * behind, { grain: 0.3 });
  }
  const parts = [
    [[-0.95, 5, 0], shell], [[0.4, 2.6, 0], () => pad(SEAT, [-0.7, 1.55], 'ahead')], [[0.42, 5, 0], machine],
    ...[-1, 1].flatMap((side) => [[[0, 6, side * 2.6], () => pad(WING, side < 0 ? [-2.95, -2.3] : [2.3, 2.95], 'right')], [[0.5, 3.5, side * 2.8], () => arm(side)]]),
  ];
  for (const [, draw] of parts.map(([there, draw]) => [where.put(there)[2], draw]).sort((one, other) => other[0] - one[0])) draw();
}
/** Its disc on the screen while it looks at us: { x, y, r } */
export function discInChair(camera, at, size = 1) {
  const middle = [at[0], CHAIR.disc[1] * size, at[2]];
  const see = parallel(camera, middle);
  const [x, y, k] = see([middle[0], middle[1], middle[2] - CHAIR.disc[0] * size]);
  return { x, y, r: CHAIR.r * size * k };
}
/** Its back on the screen while it looks away: the middle and half the height of what stands above `from` metres */
export function backOfChair(camera, at, size, from) {
  const see = parallel(camera, [at[0], CHAIR.disc[1] * size, at[2]]);
  const [x, top] = see([at[0], CHAIR.high * size, at[2] - 1.35 * size]);
  const [, bottom] = see([at[0], from, at[2] - 1.35 * size]);
  return { x, y: (top + bottom) / 2, r: (bottom - top) / 2 };
}
