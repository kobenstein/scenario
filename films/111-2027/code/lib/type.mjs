// Film 111 · generic type helpers, extracted from film 105's f13_kit.mjs (measure, maskLine) and f16_kit.mjs (rise) WITHOUT the film 13/16
// motifs (hourglass, sand, book) that live in those files. maskLine = a serif/sans line rising from an invisible baseline.
import { createCanvas } from '@napi-rs/canvas';
import * as E from './f10_editorial.mjs';
const { P, rgba, mixHex, clamp, expoOut } = E;
export const rise = (x) => 1 - (1 - clamp(x)) ** 3;   // calm rise for text (cubic out)
const MEAS = createCanvas(8, 8).getContext('2d');
export function measure(s, size, serif = true, weight = 600) { MEAS.font = serif ? `${size}px "Instrument Serif"` : `${weight} ${size}px Inter`; return MEAS.measureText(s).width; }
export function maskLine(ctx, segs, x, y, size, u, o = {}) {
  const serif = o.serif ?? true, k = expoOut(clamp(u)), dy = (1 - k) * size * 1.15;
  let xx = x; const xs = [];
  const total = segs.reduce((s, [txt]) => s + measure(txt, size, serif, o.weight), 0);
  if (o.align === 'center') xx = x - total / 2; else if (o.align === 'right') xx = x - total;   // film 54: right-aligned lines end at x
  ctx.save(); ctx.beginPath(); ctx.rect(xx - size, y - size * 1.25, total + size * 2, size * 1.25 + size * .32); ctx.clip();   // the invisible baseline mask
  for (const [txt, warm] of segs) {
    xs.push(xx);
    const col = warm > 0 ? mixHex(o.col ?? P.cream, P.halo0, clamp(warm)) : (o.col ?? P.cream);
    E.glowText(ctx, txt, xx, y + dy, { size, serif, col, weight: o.weight, glow: o.glow ?? true });
    if (warm > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; E.glowText(ctx, txt, xx, y + dy, { size, serif, col: rgba(P.halo0, .35), a: clamp(warm), weight: o.weight }); ctx.restore(); }   // a (not the colour alpha) also scales the shadow: no step on the first warm frame
    xx += measure(txt, size, serif, o.weight);
  }
  ctx.restore();
  return { w: total, xs, x0: xs[0] };
}

