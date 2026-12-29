// The hoop: the machine as a narrow ring of cyan light. Its back and its front half are drawn apart, so that a body, a dish or a book can stand inside it.
import { clamp, form, halo, limb, mixHex, P, scaled } from '../../../../../bausatz/index.mjs';
import { fade, rim } from './grain.mjs';

/**
 * hoop(ctx, x, y, r, options): (x, y) = its middle, r = radius in px.
 *
 * tilt    how far it is open to us, −1 … 1: 0.2 = lying, seen a little from above (the front half is the lower arc) · −0.2 = seen from below (the front half is the upper arc) · 1 = upright circle
 * part    'back' | 'front' = only this half, drawn before and after what stands inside · left out: both
 * rot     roll in radians · lit 0..1 · t lets two glints run around it · thick = line in shares of r
 * scan    0..1 = curtain of light that hangs down from it, scanDepth = its length in shares of r (negative = upwards)
 */
export function hoop(ctx, x, y, r, { tilt = 0.2, part = null, rot = 0, lit = 1, t = 0, thick = 0.011, scan = 0, scanDepth = 0.5, colour = P.c1 } = {}) {
  if (lit <= 0.01) return;
  const near = tilt >= 0 ? 1 : -1; // on which side the front half lies
  scaled(ctx, x, y, r / 1000, (c) => {
    c.globalAlpha *= clamp(lit);
    const half = (front) => {
      const count = 48;
      const arc = Array.from({ length: count + 1 }, (_, i) => {
        const a = (Math.PI * i) / count;
        return [Math.cos(a) * 1000, Math.sin(a) * 1000 * Math.abs(tilt) * (front ? near : -near)];
      });
      const line = 1000 * thick;
      if (scan > 0 && front) curtain(c, arc, scan, scanDepth * 1000, colour);
      rim(arc, P.c3, line * (front ? 9 : 6), 0.75, { open: true, fall: 1 })(c);
      rim(arc, P.c2, line * (front ? 4 : 3), 0.8, { open: true, fall: 1 })(c);
      form(c, limb(arc, arc.map((_, i) => line * (front ? 0.55 + 0.6 * Math.sin((Math.PI * i) / count) : 0.55 - 0.2 * Math.sin((Math.PI * i) / count))), 96), front ? mixHex(colour, P.c0, 0.6) : mixHex(colour, P.c3, 0.45));
      for (const [k, speed] of [[0, 0.11], [0.5, 0.11]]) { // glints run around
        const turn = (((t * speed + k) % 1) + 1) % 1;
        const onFront = turn < 0.5;
        if (onFront !== front) continue;
        const a = (turn % 0.5) * 2 * Math.PI;
        const px = Math.cos(front ? a : Math.PI - a) * 1000;
        const py = Math.sin(a) * 1000 * Math.abs(tilt) * (front ? near : -near);
        halo(c, px, py, line * 11, P.c0, front ? 0.9 : 0.5, { grain: 0.25 });
      }
    };
    if (part !== 'front') half(false);
    if (part !== 'back') half(true);
  }, rot);
}

/** Light that falls from the front half like a thin curtain */
function curtain(c, arc, amount, depth, colour) {
  const middle = arc[Math.floor(arc.length / 2)][1];
  c.save();
  c.globalAlpha *= amount;
  form(c, (q) => {
    for (const [x, y] of arc) q.lineTo(x, y);
    for (const [x, y] of arc.toReversed()) q.lineTo(x, y + depth);
    q.closePath();
  }, null, fade(0, middle * 0.3, 0, middle + depth * 0.9, colour, 0.42, 1.6));
  c.restore();
}
