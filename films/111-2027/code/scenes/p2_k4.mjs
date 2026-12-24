// Film 111 · P2 · Kapitel 4 (Lösung) · 4.01–4.45 (Mid-Roll 4 nach 4.45 = Paketgrenze) · 8:44–11:08 (Platzhalter-Timing)
// STUB: returns the placeholder animatic of its rows. The builder replaces rows with real shots (docs/shots.md = the plan per row,
// docs/MOTION.md = world, palette, carriers, docs/BAUPAKETE.md = scope and acceptance). One shot may span several rows: give it the id of
// its FIRST row and delete the covered ids from TODO. Shot = { id, draw(ctx, t, s), pre, out: carrier into the next shot }.
// Import ONLY ../lib/f111_kit.mjs (+ ../lib/p2_parts.mjs for package helpers).
import * as K from '../lib/f111_kit.mjs';
export const ROWS = ["4.01", "4.02", "4.03", "4.04", "4.05", "4.06", "4.07", "4.08", "4.09", "4.10", "4.11", "4.12", "4.13", "4.14", "4.15", "4.16", "4.17", "4.18", "4.19", "4.20", "4.21", "4.22", "4.23", "4.24", "4.25", "4.26", "4.27", "4.28", "4.29", "4.30", "4.31", "4.32", "4.33", "4.34", "4.35", "4.36", "4.37", "4.38", "4.39", "4.40", "4.41", "4.42", "4.43", "4.44", "4.45"];
export default async function p2_k4(Tm, R) {
  const built = [];                          // real shots go here
  const done = new Set(built.map((s) => s.id).concat([]));   // + ids covered by multi-row shots
  return [...built, ...K.placeholderShots(ROWS.filter((id) => !done.has(id)), Tm, R)];
}
