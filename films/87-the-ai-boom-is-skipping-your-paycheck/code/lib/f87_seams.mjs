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

// ===== new ending (9.12., vo-v6): three new chunks c09 (N1) · c10 (N2) · c11 (N3) =====
// c09 → c10 (F.15 − .3 s, N1 → N2): THE FUND COIN: night ground, one glowing gold disc (a public fund, the "vault" of Alaska shrunk to a
// coin) at the centre, nothing else. c09's last shot (F.14, the 1976 lock) ends on exactly this (`out: cut`); c10 `id: 'F.15', pre: .3`
// starts on it and turns the coin into Norway's globe of company dots.
export const FUND = { x: 960, y: 470, r: 92 };
export function seamFund(ctx, t) {
  K.ground(ctx, t, { glow: [960, 470, 900, .42] });
  const { x, y, r } = FUND, p = 1 + .015 * Math.sin(t * 1.9);
  K.halo(ctx, x, y, r * 3.2, .5, K.GOLD.base, K.GOLD.core);
  ctx.save(); ctx.fillStyle = K.lin(ctx, x - r, y - r, x + r, y + r, [[0, K.GOLD.lit], [.55, K.GOLD.base], [1, K.GOLD.deep || K.GOLD.base]]);
  ctx.beginPath(); ctx.arc(x, y, r * p, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = K.rgba(K.P.cream, .55); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r * p * .78, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  return { x, y, r: r * p };
}
// c10 → c11 (G.01 − .35 s, N2 → N3): THE ANCHOR: the K of light lying on the night plain (KV.ground), you at the knick looking along the arms.
// c10's last shot (F.33 'They disagree on how. Talk is not a decision.') ends on exactly this (`out: cut`); c11 `id: 'G.01', pre: .35`
// starts on it (THE CATCH?).
export function seamG01(ctx, t) {
  const V = { ...K.KV.ground, x: K.KV.ground.x + K.drift(t, .006, 1) };
  K.plain(ctx, t, V, { starA: 1 });
  const k = K.kLetter(ctx, t, { view: V, fork: .4 });
  K.du(ctx, k.F[0] + k.pw * .12, k.F[1] + k.pw * .01, k.pw * .17, { pose: 'look', look: .35 });
  return k;
}
