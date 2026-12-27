// KJ's mother and father at the crib, in metres of the room: Kyle on the left, she on the right, the crib between them. 5.16 throws them as shadows on the milk glass, 5.17 to 5.21 stand in the same room.
// see([x, y, z]) → [x on the screen, y, px per metre]
import { clamp, form, limb, mix, rgba, sh } from '../../../../bausatz/index.mjs';
import { POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { CAST } from './people.mjs';
import { BACK, body, LEFT, RIGHT } from './s5_body.mjs';
import { cot, jersey, MOM } from './s5_teile.mjs';

export const KYLE = { x: -0.83, h: 1.96 };
export const MOTHER = { x: 0.82, h: 1.78 };
export const CRIB = { x: 0, rim: 0.98, wide: 1.02 };

/** Feet and height of somebody on the screen */
export const stand = (see, { x, h, z = 0 }) => { const [sx, sy, k] = see([x, 0, z]); return [sx, sy, h * k]; };
/** A point of the screen in the units of a body that stands at [x, y, height] */
export const inUnits = ([px, py], [x, y, h]) => [((px - x) * 1000) / h, ((py - y) * 1000) / h];
/** A hand that lies on the rim of the crib. side −1 = its left end, further = metres along the rim towards the middle */
function onRim(see, side, further, at) {
  const [px, py] = inUnits(see([CRIB.x + side * (0.5 * CRIB.wide - further), CRIB.rim + 0.035, 0]), at);
  return { at: [px, py], up: [0, 0.3, 1], face: [0, 1, -0.25], pose: POSE.rest };
}

/** The hand that never lets go of the crib. Its fingers point over the rim on the screen, so it lies still while the one it belongs to turns away */
const staysOnRim = (see, side, further, at) => ({ on: 1, at: onRim(see, side, further, at).at, turned: turnTo([-side, 0.3, 0], [0.25 * side, 1, 0], side < 0 ? 'right' : 'left'), pose: POSE.rest });
/** Between two values, u from a (0) to b (1) */
const share = (a, b, u) => clamp((u - a) / (b - a));

/**
 * watches 0..1 = he looks down at the child, leans 0..1 = he bends towards it, holds 0..1 = his left hand lies on the rim. His right hand always does, whatever he looks at:
 * from the side its elbow hangs, from behind the arm goes straight down to the crib
 */
export function father(ctx, see, t, { look = CAST.kyle, angle = RIGHT, watches = 1, leans = watches, holds = 1, ...more } = {}) {
  const at = stand(see, KYLE);
  body(ctx, ...at, {
    t, look, short: 1, angle, lean: 0.2 * leans, bow: 0.1 * leans, nod: mix(0, -0.55, watches), l: 0.25, r: 1, shade: 0.7, sun: [0.95, -0.2], size: 120, wide: [54, 49, 33],
    right: { bend: mix(-1, 0.4, share(RIGHT, BACK, angle)), ...staysOnRim(see, -1, 0.015, at) }, left: { on: holds, bend: -1, ...onRim(see, -1, 0.13, at) }, ...more,
  });
}
/** holds 0..1 = her right hand lies on the rim, heart 0..1 = it lies on her heart. Her left hand stays on the crib, also when she turns away from it: then it lies there behind her */
export function mother(ctx, see, t, { look = MOM, angle = LEFT, watches = 1, leans = watches, holds = 1, heart = 0, ...more } = {}) {
  const at = stand(see, MOTHER);
  const onHeart = { on: heart, free: 1, at: [24, -686 + 5 * Math.sin(1.7 * t)], turned: { yaw: 190, pitch: 8, roll: 40 }, pose: POSE.rest, bend: -1, size: 104 };
  body(ctx, ...at, {
    t: t + 1.7, look, hair: 'bun', angle, lean: 0.15 * leans, bow: 0.09 * leans, nod: mix(0, -0.5, watches), l: 1, r: 0.25, shade: 0.7, sun: [-0.95, -0.2], size: 106,
    left: { bend: mix(-0.3, 1, share(BACK, LEFT, angle)), ...staysOnRim(see, 1, 0.05, at) },
    right: heart > 0 ? onHeart : { on: 0.9 * holds, bend: 1, ...onRim(see, 1, 0.14, at) }, ...more,
  });
}
/** His tiny jersey hangs over the clear tub, two pegs hold it at the rim. Kyle has brought it along, for one day. The small lamp stands above it */
export function pinned(ctx, see, t) {
  const [x, y, k] = see([0.11, CRIB.rim, -0.03]);
  const size = 0.2 * k; // px of its width
  jersey(ctx, x, y + 0.05 * size, size, { l: 0.55, r: 0.55, top: 1, shade: 0.6, sway: 0.22 * Math.sin(1.1 * t), tilt: 0.012 * Math.sin(1.1 * t + 0.6) });
  for (const side of [-1, 1]) {
    const px = x + side * 0.31 * size;
    form(ctx, (c) => c.roundRect(px - 0.045 * size, y - 0.15 * size, 0.09 * size, 0.33 * size, 0.03 * size), '#c98a4b', sh(px - 0.06 * size, 0, px + 0.04 * size, 0, '#ffe2ae', 0.85), sh(px + 0.06 * size, 0, px - 0.01 * size, 0, '#7a4a2c', 0.8));
    form(ctx, limb([[px, y - 0.12 * size], [px, y + 0.15 * size]], [0.008 * size, 0.008 * size], 4), rgba('#5a3222', 0.7));
  }
}
/** The crib with the bundle, its head lies on the left. flat = one colour, for its shadow */
export function crib(ctx, see, t, { flat = null, ...more } = {}) {
  const [x, , k] = see([CRIB.x, 0, 0]);
  const [, rim] = see([CRIB.x, CRIB.rim, 0]);
  const [, floor] = see([CRIB.x, 0, 0]);
  ctx.save();
  ctx.translate(x, rim);
  if (flat) {
    const w = 0.5 * CRIB.wide * k;
    form(ctx, (q) => {
      q.rect(-1.03 * w, -0.03 * k, 2.06 * w, 0.06 * k);
      q.moveTo(-w, 0); q.lineTo(w, 0); q.lineTo(0.9 * w, 0.34 * k); q.lineTo(-0.9 * w, 0.34 * k); q.closePath();
      for (const s of [-1, 1]) q.rect(s * 0.84 * w - 0.02 * k, 0.3 * k, 0.04 * k, floor - rim - 0.3 * k);
      q.moveTo(-0.4 * w, 0); q.arc(-0.5 * w, 0, 0.1 * k, 0, Math.PI, true); q.closePath();
    }, flat);
  } else {
    ctx.scale(-1, 1);
    cot(ctx, 0, 0, (CRIB.wide * k) / 250, { t, l: 0.8, r: 0.8, top: 1, ...more });
  }
  ctx.restore();
}
