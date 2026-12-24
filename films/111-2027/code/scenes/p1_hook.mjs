// Film 111 · P1 · Hook H.01–H.26 + Clark-Audiokarte C4 · 0:00–1:31 (Platzhalter-Timing)
// STUB: returns the placeholder animatic of its rows. The builder replaces rows with real shots (docs/shots.md = the plan per row,
// docs/MOTION.md = world, palette, carriers, docs/BAUPAKETE.md = scope and acceptance). One shot may span several rows: give it the id of
// its FIRST row and delete the covered ids from TODO. Shot = { id, draw(ctx, t, s), pre, out: carrier into the next shot }.
// Import ONLY ../lib/f111_kit.mjs (+ ../lib/p1_parts.mjs for package helpers).
import * as K from '../lib/f111_kit.mjs';
export const ROWS = ["H.01", "H.02", "H.03", "H.04", "H.05", "H.06", "H.07", "H.08", "H.09", "H.10", "H.11", "H.12", "H.13", "H.14", "H.15", "H.16", "H.17", "H.18", "H.19", "H.20", "H.21", "H.22", "C4", "H.23", "H.24", "H.25", "H.26"];
export default async function p1_hook(Tm, R) {
  const built = [];                          // real shots go here
  const done = new Set(built.map((s) => s.id).concat([]));   // + ids covered by multi-row shots
  return [...built, ...K.placeholderShots(ROWS.filter((id) => !done.has(id)), Tm, R)];
}
