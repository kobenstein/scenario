// Film 111 · P1 · Kapitel 2 · 2.01–2.42 + Clark-Audiokarte C5 (Mid-Roll 2 nach 2.42 = Paketgrenze) · 2:30–5:35 (Platzhalter-Timing)
// STUB: returns the placeholder animatic of its rows. The builder replaces rows with real shots (docs/shots.md = the plan per row,
// docs/MOTION.md = world, palette, carriers, docs/BAUPAKETE.md = scope and acceptance). One shot may span several rows: give it the id of
// its FIRST row and delete the covered ids from TODO. Shot = { id, draw(ctx, t, s), pre, out: carrier into the next shot }.
// Import ONLY ../lib/f111_kit.mjs (+ ../lib/p1_parts.mjs for package helpers).
import * as K from '../lib/f111_kit.mjs';
export const ROWS = ["2.01", "2.02", "2.03", "2.04", "2.05", "2.06", "2.07", "2.08", "2.09", "2.10", "2.11", "2.12", "2.13", "2.14", "2.15", "2.16", "2.17", "2.18", "2.19", "2.20", "2.21", "2.22", "2.23", "2.24", "2.25", "2.26", "2.27", "2.28", "2.29", "2.30", "2.31", "2.32", "2.33", "C5", "2.34", "2.35", "2.36", "2.37", "2.38", "2.39", "2.40", "2.41", "2.42"];
export default async function p1_k2(Tm, R) {
  const built = [];                          // real shots go here
  const done = new Set(built.map((s) => s.id).concat([]));   // + ids covered by multi-row shots
  return [...built, ...K.placeholderShots(ROWS.filter((id) => !done.has(id)), Tm, R)];
}
