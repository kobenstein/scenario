// Film 111 · P3 · Kapitel 5b · 5.29–5.60 (Pointe-Anker 5.51/5.57–5.58) · 13:00–14:41 (Platzhalter-Timing)
// STUB: returns the placeholder animatic of its rows. The builder replaces rows with real shots (docs/shots.md = the plan per row,
// docs/MOTION.md = world, palette, carriers, docs/BAUPAKETE.md = scope and acceptance). One shot may span several rows: give it the id of
// its FIRST row and delete the covered ids from TODO. Shot = { id, draw(ctx, t, s), pre, out: carrier into the next shot }.
// Import ONLY ../lib/f111_kit.mjs (+ ../lib/p3_parts.mjs for package helpers).
import * as K from '../lib/f111_kit.mjs';
export const ROWS = ["5.29", "5.30", "5.31", "5.32", "5.33", "5.34", "5.35", "5.36", "5.37", "5.38", "5.39", "5.40", "5.41", "5.42", "5.43", "5.44", "5.45", "5.46", "5.47", "5.48", "5.49", "5.50", "5.51", "5.52", "5.53", "5.54", "5.55", "5.56", "5.57", "5.58", "5.59", "5.60"];
export default async function p3_k5b(Tm, R) {
  const built = [];                          // real shots go here
  const done = new Set(built.map((s) => s.id).concat([]));   // + ids covered by multi-row shots
  return [...built, ...K.placeholderShots(ROWS.filter((id) => !done.has(id)), Tm, R)];
}
