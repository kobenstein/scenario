// world/hook.mjs · film 113 · the whole hook as one move. Every part is its own world with its own camera; the seams are pictures that both sides share.
import * as AB from './hook_ab.mjs';
import * as CD from './hook_cd.mjs';
export const shaders = AB.shaders;
export function setup(g) { AB.setup?.(g); CD.setup?.(g); }
const CUT = 12.53;                                                                         // the water has closed over the lens: from here on we are below
export function scene(t, g) {
  if (t < CUT) { const post = AB.scene(t, g); if (t > 12.22) { CD.dive(g, t); if (t > 12.29) { CD.bubbles(g, t); CD.sinking(g, t); } } return post; }
  return CD.scene(t, g);
}
export const samples = (t) => t < CUT ? 1 : CD.samples(t);
