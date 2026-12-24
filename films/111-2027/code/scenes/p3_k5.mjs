// Film 111 · P3 · Kapitel 5a · 5.01–5.28 + Clips C1, C3 Erdil · 11:08–13:00 (Platzhalter-Timing)
// STUB: returns the placeholder animatic of its rows. The builder replaces rows with real shots (docs/shots.md = the plan per row,
// docs/MOTION.md = world, palette, carriers, docs/BAUPAKETE.md = scope and acceptance). One shot may span several rows: give it the id of
// its FIRST row and delete the covered ids from TODO. Shot = { id, draw(ctx, t, s), pre, out: carrier into the next shot }.
// Import ONLY ../lib/f111_kit.mjs (+ ../lib/p3_parts.mjs for package helpers).
import * as K from '../lib/f111_kit.mjs';
export const ROWS = ["5.01", "5.02", "5.03", "5.04", "5.05", "5.06", "5.07", "5.08", "C1", "5.09", "5.10", "5.11", "5.12", "5.13", "5.14", "5.15", "5.16", "5.17", "5.18", "5.19", "5.20", "5.21", "5.22", "C3", "5.23", "5.24", "5.25", "5.26", "5.27", "5.28"];
export default async function p3_k5(Tm, R) {
  const built = [];                          // real shots go here
  const done = new Set(built.map((s) => s.id).concat([]));   // + ids covered by multi-row shots
  return [...built, ...K.placeholderShots(ROWS.filter((id) => !done.has(id)), Tm, R)];
}
