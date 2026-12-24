// Film 111 · P1 · Kapitel 1 · 1.01–1.16 (Wende-Anker 1.05/1.15, Mid-Roll 1 nach 1.16) · 1:31–2:30 (Platzhalter-Timing)
// STUB: returns the placeholder animatic of its rows. The builder replaces rows with real shots (docs/shots.md = the plan per row,
// docs/MOTION.md = world, palette, carriers, docs/BAUPAKETE.md = scope and acceptance). One shot may span several rows: give it the id of
// its FIRST row and delete the covered ids from TODO. Shot = { id, draw(ctx, t, s), pre, out: carrier into the next shot }.
// Import ONLY ../lib/f111_kit.mjs (+ ../lib/p1_parts.mjs for package helpers).
import * as K from '../lib/f111_kit.mjs';
export const ROWS = ["1.01", "1.02", "1.03", "1.04", "1.05", "1.06", "1.07", "1.08", "1.09", "1.10", "1.11", "1.12", "1.13", "1.14", "1.15", "1.16"];
export default async function p1_k1(Tm, R) {
  const built = [];                          // real shots go here
  const done = new Set(built.map((s) => s.id).concat([]));   // + ids covered by multi-row shots
  return [...built, ...K.placeholderShots(ROWS.filter((id) => !done.has(id)), Tm, R)];
}
