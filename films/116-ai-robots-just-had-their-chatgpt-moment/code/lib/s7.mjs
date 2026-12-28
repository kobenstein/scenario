// What station 7 shares: its paper, the golden screw, the signs of the trades, and a spring that sits under a plate or in a box.
import { art, clamp, even, form, H, limb, memo, mixHex, plate, rgba, scaled, W } from '../../../../bausatz/index.mjs';
import { GOLD } from './kitchen.mjs';
import { capsule, lampFor, matter, oval, part, plank, put } from './matter.mjs';
import { coil } from './things.mjs';

// ── paper ──
export const PAPER = [[0, '#d8cbe6'], [0.4, '#eee2e8'], [0.72, '#f8f0e6'], [1, '#fffdf5']];
/** A bright page that fills the picture and 120 px more on every side. The light lies where light(x, y) is high */
export function paper(ctx, { x = 0, key = 'page', light = null } = {}) {
  const shine = light ?? ((px, py) => 1.04 - 0.3 * Math.hypot((px - 760) / 1300, (py - 300) / 900) ** 1.5);
  ctx.drawImage(memo(`s7 paper ${key}`, () => plate(W + 240, H + 240, (px, py) => shine(px - 120, py - 120), PAPER, { grain: 0.12 })), x - 120, -120);
}
export const INK7 = '#2b2a68';

// ── the golden screw ──
/** The screw that rattles in 7.10 and comes back in station 8. x, y = its middle, w = its length in px, head on the left · turn = it is screwed, in radians */
export function screw(ctx, x, y, w, { angle = 0, turn = 0, lamp = [x - 400, y - 700], light = GOLD } = {}) {
  const size = w / 100;
  const at = lampFor(lamp, x, y, size, angle);
  scaled(ctx, x, y, size, (c) => {
    part(c, even([[-32, -9, 1], [32, -7, 1], [50, 0, 1], [32, 7, 1], [-32, 9, 1]], 60, 0.5), { ...light, ground: light.dark }, at, { edge: 0.1 });
    const step = 7.4;
    const shift = (((turn / (2 * Math.PI)) % 1) + 1) % 1;
    for (let i = 0; i < 10; i++) {
      const px = -30 + (i + shift) * step;
      if (px > 40) continue;
      const r = 12.5 * clamp((50 - px) / 22);
      part(c, limb([[px - 2.6, -r], [px + 2.6, r]], [2.4, 2.4], 16), light, at, { edge: 0.2 });
    }
    part(c, even([[-34, -24, 1], [-40, -22], [-50, -12], [-52, 0], [-50, 12], [-40, 22], [-34, 24, 1]], 60, 0.5), light, at, { edge: 0.12 });
    form(c, plank(-53, -3.2 * Math.abs(Math.cos(turn)) - 0.8, 9, 6.4 * Math.abs(Math.cos(turn)) + 1.6, 1), light.dark);
  }, angle);
}

// ── the golden spring ──
/** A spring under something: x, y = its foot, r = its radius in px, tall = how high it stands in px. Kept as a picture for every height, because there are fifty of them */
export function springOf(ctx, x, y, r, tall, { angle = 0, turns = 5 } = {}) {
  const steps = 24;
  const share = Math.round((tall / r) * steps) / steps;
  const px = r > 90 ? 160 : r > 34 ? 80 : 36;
  const high = Math.max(0.16, share) * px;
  const pad = px * 0.5;
  const picture = art(`spring ${px} ${turns} ${share}`, 2 * px + 2 * pad, high + 2 * pad, (c) => coil(c, [px + pad, high + pad], [px + pad, pad], px, { turns, wire: px * (px < 40 ? 0.4 : 0.24), lamp: [-px * 4, -px * 5] }));
  scaled(ctx, x, y, r / px, (c) => c.drawImage(picture, -px - pad, -high - pad), angle);
}

// ── signs of the trades, on the front of a lunch box in its units (100 = its width) ──
const cream = matter('#f3e7d8', '#fffdf4', '#b9a6cf', '#ffffff');
export const TRADES = {
  helmet: (c, at) => { part(c, even([[-15, 6, 1], [-14, -4], [-8, -11], [0, -13], [8, -11], [14, -4], [15, 6, 1]], 40), cream, at, { edge: 0.06 }); part(c, plank(-18, 4, 36, 4, 2), cream, at, { edge: 0.1 }); },
  chef: (c, at) => { for (const [x, y, r] of [[-8, -6, 7.5], [8, -6, 7.5], [0, -10, 8.5]]) part(c, oval([x, y], r), cream, at, { edge: 0.06 }); part(c, plank(-9, -2, 18, 12, 1), cream, at, { edge: 0.06 }); },
  broom: (c, at) => { part(c, capsule([10, -15], [-2, 1], 1.6), cream, at); part(c, [[-6, -3], [4, 4], [-4, 14], [-17, 6]], cream, at, { edge: 0.06 }); },
  wrench: (c, at) => { part(c, put(plank(-2.6, -8, 5.2, 24, 2.4), [0, 0], 0.7), cream, at, { edge: 0.06 }); part(c, put(even([[-7, -20, 1], [-3, -14], [3, -14], [7, -20, 1], [9, -12], [4, -5], [-4, -5], [-9, -12]], 40, 0.5), [0, 0], 0.7), cream, at, { edge: 0.06 }); },
  scissors: (c, at) => { for (const s of [-1, 1]) { part(c, capsule([s * 4, 6], [-s * 6, -14], 1.8, 1), cream, at); part(c, oval([s * 7, 9], 5), cream, at, { edge: 0.08 }); form(c, oval([s * 7, 9], 2.6), rgba('#2b2a68', 0.6)); } },
  book: (c, at) => { for (const s of [-1, 1]) part(c, [[0, -8], [s * 16, -12], [s * 16, 8], [0, 12]], cream, at, { edge: 0.05 }); form(c, plank(-0.6, -8, 1.2, 20), rgba('#2b2a68', 0.5)); },
};

// ── small things ──
/** One colour as a material in the light of this station */
export const dyed = (colour) => matter(colour, mixHex(colour, '#fffaf0', 0.72), mixHex(colour, '#3b3580', 0.55), '#ffffff');
export const sheet = (ctx, x, y, w, h, lamp, r = 8) => {
  form(ctx, plank(x + 10, y + 16, w, h, r), rgba('#5a5296', 0.32));
  part(ctx, plank(x, y, w, h, r), matter('#f6eee8', '#ffffff', '#c9bbdf', '#ffffff'), lamp, { edge: 0.015, wrap: 0.5 });
};
export { GOLD };
