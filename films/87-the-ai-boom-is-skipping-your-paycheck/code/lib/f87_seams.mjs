// Film 87 · SEAM PICTURES between builders (owned by the LEAD). At a seam the earlier chunk ENDS on exactly this call and the later chunk
// STARTS on exactly this call (identical frame, so the boundary is a plain `cut` that nobody can see). Both sides import from here; never
// import private parts of another builder's chunk. docs/BRIEF-builders.md §4.
import * as K from './f87_kit.mjs';
export { endK, K4 } from '../scenes/c01.mjs';   // c01 → c02 (A.01 − .35 s): ground + upright K (bend .75, warm .55) + ghost bend + you

// c04 → c05 (B.05 − .3 s, B1 → B2): after C2 the plate has folded back into the K of B.04; what is left is the upright K of c01 WITHOUT
// the bend and without you (the spending K has become the pay K again), glow on the fork. c05 then grows the BofA lines out of its arms
// (B.05 = "from H.21": the same chart grammar as c01 S4).
export const KB05 = { geom: { climb: .12, slide: .12, bend: 0 }, warm: 0, view: { ...K.KV.upright, hy: 520 } };
export function seamB05(ctx, t) {
  K.ground(ctx, t, { glow: [960, 520, 950, .45] });
  return K.kLetter(ctx, t, { view: KB05.view, geom: KB05.geom, warm: KB05.warm, fork: .35 });
}

// c07 → c08 (E.10 − .35 s, B2 → B3): the dark office of E.09 at night, ONE window still lit (yours, 3rd floor, 2nd from the left).
// c07's last shot (E.09: the degree, the dark empty office behind it) ends on this, the degree has left the frame; c08 (E.10) lets that
// light go out on "disappears". lit = 1 at the seam.
export const YOUR_WIN = 15;   // window index (row-major, 7 × 7 grid): 3rd row from the top, 2nd from the left
export function seamE10(ctx, t, lit = 1) {
  K.ground(ctx, t, { glow: [960, 600, 900, .4] });
  const x = 700, y = 800, w = 520, h = 560;
  const b = K.building(ctx, t, x, y, w, h, { kind: 'office', seed: 10, lit: (k) => (k === YOUR_WIN ? lit : 0) });
  return b;
}
