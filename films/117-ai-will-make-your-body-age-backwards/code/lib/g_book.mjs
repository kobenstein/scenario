// S.60, S.61: the two notes that are left, the great book behind their paper, its leaves that run, and the machine that finds the place.
import { circlePts, clamp, form, halo, lin, mix, s2 } from '../../../../bausatz/index.mjs';
import { chance, faded, lay, lineOf, motes, scenery, step, TAU, tone } from './g_kit.mjs';
import { book, fade, hoop, note } from './signs.mjs';

export const BOOK = { x: 960, y: 742, w: 1500, tilt: 0.6 };
export const PAIR = [['hand', 640, 150, 0.03], ['chest', 1290, 176, -0.035]]; // the two notes in front of us
export const BIG = 560; // their width
const LEAVES = 7; // so many turn at the same time
/** Cells as round lanterns in the depth of the hall. lit 0..1 */
function cellHall(ctx, t, lit) {
  scenery(ctx, 'book hall', (c) => {
    lay(c, 960, 640, 980, [[0, '#1c1a5c'], [0.3, '#3f3488'], [0.58, '#8258a4'], [0.82, '#d78f98'], [1, '#ffd49c']], { base: 0.12, seed: 271 });
    const spots = chance(83, 90);
    for (let i = 0; i < 30; i++) {
      const [x, y, r] = [-60 + spots[i * 3] * 2040, -40 + spots[i * 3 + 1] * 640, 34 + 70 * spots[i * 3 + 2] ** 2];
      form(c, circlePts(x, y, r, 50), '#4a3a94', fade(960, 640, x, y - r, '#c98aa8', 0.65), fade(x - r, y - r, x + r * 0.2, y, '#2a246c', 0.5));
      form(c, circlePts(x + (960 - x) * 0.02, y + r * 0.1, r * 0.42, 40), '#b0709c', fade(960, 640, x, y, '#ffd0a0', 0.8));
    }
  });
  const spots = chance(59, 60);
  for (let i = 0; i < 15; i++) halo(ctx, 60 + spots[i * 4] * 1800, 40 + spots[i * 4 + 1] * 420, 40 + 50 * spots[i * 4 + 2], '#ffcf90', (0.35 + 0.3 * Math.sin(t * 1.2 + i * 2)) * (0.6 + 0.4 * lit), { grain: 0.35 });
}
/**
 * run = how often the leaves have turned so far (stepless), last = the value of it at which the last one lies down, solid 1 … 0 = the paper of the two notes, away 0..1 = they have flown off,
 * ring 0..1 = the hoop has come down, search 0..1 = its light, found 0..1 = the page glows
 */
export function pages(ctx, t, { run, last, solid, away, ring, search, found }) {
  cellHall(ctx, t, found);
  halo(ctx, BOOK.x, BOOK.y - 80, 900, '#ffd9a0', 0.4 + 0.4 * found, { grain: 0.35 });
  const flips = Array.from({ length: LEAVES + 1 }, (_, i) => Math.floor(run * LEAVES) - LEAVES + i).filter((n) => n / LEAVES <= last - 1).map((n) => run - n / LEAVES).filter((u) => u > 0.01 && u < 0.99);
  const [hx, hy] = [BOOK.x + 260 * Math.sin(run * 0.55) * (1 - found) + 330 * found, mix(-260, 356, s2(ring)) + 9 * Math.sin(t * 1.7)];
  const open = (c, flip) => book(c, BOOK.x, BOOK.y, BOOK.w, { t, tilt: BOOK.tilt, lit: 0.9, flip, lines: 11, seed: 3, read: found > 0 ? (u, v) => (u > 0.04 && Math.abs(v) < 0.5 ? found * clamp(1.6 - Math.abs(u - 0.5) * 1.6) : 0) : null });
  const at = open(ctx, flips);
  if (flips.length === 1 && flips[0] > 0.85) faded(ctx, s2(lin(0.85, 0.99, flips[0])), (c) => open(c, [])); // the last leaf becomes the page
  if (found > 0) { // the place: its page burns golden, light rises from it
    const page = [at(0.05, -0.47, 0.01), at(0.95, -0.47, 0.01), at(0.95, 0.47, 0.01), at(0.05, 0.47, 0.01)];
    faded(ctx, 0.34 * found, (c) => form(c, page, '#ffcf5a'));
    faded(ctx, 0.55 * found, (c) => form(c, [page[0], page[1], [page[1][0] + 130, -80], [page[0][0] - 130, -80]], null, fade(960, 900, 960, 60, '#ffe08a', 0.9, 1.4)));
    halo(ctx, (page[0][0] + page[2][0]) / 2, (page[0][1] + page[2][1]) / 2, 620, '#ffe09a', 0.8 * found, { grain: 0.3 });
  }
  if (ring > 0) {
    faded(ctx, search, (c) => form(c, [[hx - 230, hy], [hx + 230, hy], [hx + 330, BOOK.y + 60], [hx - 330, BOOK.y + 60]], null, fade(hx, hy - 20, hx, BOOK.y + 130, '#fff0b8', 0.8, 1.5)));
    hoop(ctx, hx, hy, 250, { tilt: 0.27, lit: 1, t, thick: 0.085 });
    for (let i = 0; i < 4; i++) { const u = (t * 1.5 + i / 4) % 1; faded(ctx, search * Math.sin(Math.PI * u) * 0.8, (c) => lineOf(c, Array.from({ length: 25 }, (_, k) => { const a = (k / 24) * TAU; return [hx + (230 + 100 * u) * Math.cos(a), hy + (BOOK.y - hy + 20) * u + (62 + 40 * u) * Math.sin(a)]; }), [[5, '#fff2c0']], { curved: true })); }
  }
  if (away < 1) PAIR.forEach(([kind, x, y, rot], i) => {
    const e = away * away;
    const side = i ? 1 : -1;
    faded(ctx, 1 - s2(clamp(away * 1.4 - 0.4)), (c) => note(c, x + side * 900 * e + side * 10 * Math.sin(t * 0.8 + i), y - 240 * e + 8 * Math.sin(t * 1.1 + i * 2), BIG * (1 + 0.5 * e), kind, { t: t + i, rot: rot + side * 0.4 * e, flutter: 0.35, curl: 0.3, paper: mix(0.16, 1, step(solid, 24)), glow: 1 - step(solid, 24), tape: false, lit: 0.95 }));
  });
  motes(ctx, t, { x: 200, y: 60, w: 1500, h: 700 }, 40, tone('#ffd8b0', '#fff3b0', found), 1.3);
}
