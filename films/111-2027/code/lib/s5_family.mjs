// KJ's mother and father at the crib, in metres of the room: Kyle on the left, she on the right, the crib between them. 5.16 throws them as shadows on the milk glass, 5.17 to 5.21 stand in the same room.
// see([x, y, z]) → [x on the screen, y, px per metre]
import { form, mix } from '../../../../bausatz/index.mjs';
import { POSE } from '../../../../bausatz/hands.mjs';
import { CAST } from './people.mjs';
import { body, LEFT, RIGHT } from './s5_body.mjs';
import { cot, MOM } from './s5_teile.mjs';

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

/** watches 0..1 = he looks down at the child, holds 0..1 = both hands lie on the rim */
export function father(ctx, see, t, { look = CAST.kyle, angle = RIGHT, watches = 1, holds = 1, ...more } = {}) {
  const at = stand(see, KYLE);
  body(ctx, ...at, {
    t, look, short: 1, angle, lean: 0.2 * watches, bow: 0.1 * watches, nod: mix(0, -0.55, watches), l: 0.25, r: 1, shade: 0.7, sun: [0.95, -0.2], size: 120, wide: [54, 49, 33],
    right: { on: holds, bend: -1, ...onRim(see, -1, 0.015, at) }, left: { on: holds, bend: -1, ...onRim(see, -1, 0.13, at) }, ...more,
  });
}
export function mother(ctx, see, t, { look = MOM, angle = LEFT, watches = 1, holds = 1, ...more } = {}) {
  const at = stand(see, MOTHER);
  body(ctx, ...at, {
    t: t + 1.7, look, hair: 'bun', angle, lean: 0.15 * watches, bow: 0.09 * watches, nod: mix(0, -0.5, watches), l: 1, r: 0.25, shade: 0.7, sun: [-0.95, -0.2], size: 106,
    left: { on: holds, bend: 1, ...onRim(see, 1, 0.01, at) }, right: { on: 0.9 * holds, bend: 1, ...onRim(see, 1, 0.11, at) }, ...more,
  });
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
