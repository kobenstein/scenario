// Film 87 · STUB shots for chunks that are not built yet (c02–c10). One shot per row of docs/shots.md in the chunk's range, so the whole
// film renders end to end: night ground, "STUB · cNN · row · TYPE", the row's "shows literally" text, clip rows as the real clip plate
// (placeholder until the frames exist), the three mid-roll hard cuts, END held to the last frame. A builder replaces the stub of a chunk
// by writing the real scenes/cNN.mjs (default export (T, R) => shots); never import this file in a finished chunk.
import fs from 'node:fs';
import * as K from './f87_kit.mjs';
import { clipPlate, CLIP_RECT } from '../scenes/clips.mjs';
const { W, P, rgba, span, caps, big, wrap, T, INK, GOLD } = K;
const ROWS = JSON.parse(fs.readFileSync(new URL('../data/rows.json', import.meta.url), 'utf8'));
// first row of every chunk (docs/shots.md §2); a chunk runs to the first row of the next one
export const CHUNK_FROM = { c01: 'H.01', c02: 'A.01', c03: 'A.12', c04: 'A.24', c05: 'B.05', c06: 'S.01', c07: 'D.06', c08: 'E.10', c09: 'F.01', c10: 'F.15', c11: 'G.01' };
export const MIDROLL_AFTER = ['A.40', 'C.12', 'E.25'];   // the shot of this row ends in a hard cut (mid-roll point)
export function chunkRows(id) {
  const ids = Object.keys(CHUNK_FROM), i = ids.indexOf(id), a = ROWS.findIndex((r) => r.id === CHUNK_FROM[id]);
  const b = ids[i + 1] ? ROWS.findIndex((r) => r.id === CHUNK_FROM[ids[i + 1]]) : ROWS.length;
  return ROWS.slice(a, b);
}
const TYPE = { E: 'EXPLAINER', M: 'MIX', S: 'SCENE', C: 'CLIP' };
// stubChunk('c02', { first: (ctx, t, s) => … }) → shots. `first` draws under the first shot (the hand-over picture of the previous chunk).
export function stubChunk(id, o = {}) {
  return chunkRows(id).map((r, i) => {
    const clip = r.type === 'C';
    return {
      id: r.id, pre: i === 0 ? (o.pre ?? 0) : 0,
      out: MIDROLL_AFTER.includes(r.id) ? { k: 'cut' } : { k: 'slide', lead: .35, dur: .7, dir: i % 2 ? -1 : 1 },
      draw(ctx, t, s) {
        K.ground(ctx, t, { glow: [960, 480, 900, .4], seed: 7 + i });
        if (i === 0 && o.first) { const u = 1 - span(t, s.a + .9, s.a + 1.6); if (u > 0) { ctx.save(); ctx.globalAlpha = u; o.first(ctx, t, s); ctx.restore(); } }
        const u = span(t, s.a + .1, s.a + .6);
        if (!clip) caps(ctx, `STUB · ${id.toUpperCase()} · ${r.id} · ${TYPE[r.type] || r.type}`, 110, 150, u, { size: 20, col: GOLD.lit });
        if (clip) {
          const R = CLIP_RECT; clipPlate(ctx, t, s.T, r.id, [R.x + 200, R.y + 200, R.w - 400, R.h - 400], span(t, s.a, s.a + .8));
          return;
        }
        if (r.phrase) caps(ctx, `"${r.phrase} …"`, 110, 196, u, { size: 18, col: INK.sub });
        const lines = wrap(r.shows, 40, r.id === 'END' ? 760 : 1500).slice(0, 8);
        lines.forEach((l, j) => big(ctx, l, 110, 300 + j * 58, 40, span(t, s.a + .2 + j * .08, s.a + .8 + j * .08)));
        if (r.id === 'END') caps(ctx, 'END SCREEN AREA · RIGHT HALF STAYS FREE', 1010, 520, u, { size: 18, col: INK.faint });
      },
    };
  });
}
