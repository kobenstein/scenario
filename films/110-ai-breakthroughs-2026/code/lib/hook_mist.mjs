// Thin mist in long wisps, for the nights of the hook: over the lake in H.01, on the floor of the archive in H.05, on the hill in H.12
//   mist(ctx, x, y, t, { k, a, layers })   x, y = middle of the upper veil · k = size · a 0..1 · layers = [[px below y, alpha, px per second]], veils that pass each other
import { memo, plate } from '../../../../bausatz/index.mjs';

const VEIL = { w: 2700, h: 150 };
const veil = (i) => memo(`path veil ${i}`, () => plate(VEIL.w, VEIL.h, (x, y) => {
  const wisp = 0.5 + 0.5 * Math.sin(x * 0.0061 + i * 2 + 0.9 * Math.sin(x * 0.0023)) * Math.sin(x * 0.0137 + y * 0.03 + i);
  const middle = VEIL.h * (0.5 + 0.16 * Math.sin(x * 0.0049 + i * 3));
  return wisp * Math.exp(-(((y - middle) / 24) ** 2)) * Math.min(1, x / 300, (VEIL.w - x) / 300);
}, [[0, '#a9bcf6', 0], [0.3, '#a9bcf6', 0.1], [1, '#d3defe', 0.5]], { grain: 0.34, seed: 21 + i }));

export function mist(ctx, x, y, t, { k = 1, a = 1, layers = [[6, 0.75, 26], [60, 0.55, -19]] } = {}) {
  if (a <= 0) return;
  layers.forEach(([below, alpha, pace], i) => {
    ctx.save();
    ctx.globalAlpha *= a * alpha;
    ctx.drawImage(veil(i), x + (pace * t - VEIL.w / 2) * k, y + (below - VEIL.h / 2) * k, VEIL.w * k, VEIL.h * k);
    ctx.restore();
  });
}
