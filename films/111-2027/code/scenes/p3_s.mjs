// Film 111 · P3 · Schluss S.01–S.25 + END (Schluss-Anker S.07–S.09/S.19, Endkarte) · 14:41–16:13 (Platzhalter-Timing)
// STUB: returns the placeholder animatic of its rows. The builder replaces rows with real shots (docs/shots.md = the plan per row,
// docs/MOTION.md = world, palette, carriers, docs/BAUPAKETE.md = scope and acceptance). One shot may span several rows: give it the id of
// its FIRST row and delete the covered ids from TODO. Shot = { id, draw(ctx, t, s), pre, out: carrier into the next shot }.
// Import ONLY ../lib/f111_kit.mjs (+ ../lib/p3_parts.mjs for package helpers).
import * as K from '../lib/f111_kit.mjs';
export const ROWS = ["S.01", "S.02", "S.03", "S.04", "S.05", "S.06", "S.07", "S.08", "S.09", "S.10", "S.11", "S.12", "S.13", "S.14", "S.15", "S.16", "S.17", "S.18", "S.19", "S.20", "S.21", "S.22", "S.23", "S.24", "S.25", "END"];
export default async function p3_s(Tm, R) {
  const built = [];                          // real shots go here
  const done = new Set(built.map((s) => s.id).concat([]));   // + ids covered by multi-row shots
  return [...built, ...K.placeholderShots(ROWS.filter((id) => !done.has(id)), Tm, R)];
}
