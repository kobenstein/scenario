// 9.06 and 9.07 in one look: the glass cabin over the dark hall with the one woman in it, and then the way that she walked down there for years begins to glow.
import { art, clamp, form, H, halo, lin, mix, osc, P, personS, prng, rgba, s2, sh, W } from '../../../../bausatz/index.mjs';
import { came, cone, crate, glowLines, kept, KRAFT, lay, within } from './s9.mjs';
import { ARM, goldArc } from './s9-past.mjs';
import { footLights, hallOf, thin } from './s9-hall.mjs';
import { eye, seen, solid } from './s1.mjs';
import { creep } from './s8.mjs';
import { flight } from './s6-fly.mjs';
import { CAST, matter, oval, part, plank, robotF, robotS, ROBOT_STRIDE, SHELL } from './signs.mjs';

const S = eye({ at: [0.3, -7], h: 9, yh: 500, f: 1000 });
const [BLOCKS, END] = [[[31, 43], [14.5, 26]], 50];
const DOOR = [[-9.6, 0, END], [-1.6, 0, END], [-1.6, 5.2, END], [-9.6, 5.2, END]];
const DOORWAY = seen(S, DOOR);
/** The open gate far back in the hall: [x, y, half width] */
export const BACK_GATE = [(DOORWAY[0][0] + DOORWAY[1][0]) / 2, (DOORWAY[0][1] + DOORWAY[2][1]) / 2, (DOORWAY[1][0] - DOORWAY[0][0]) / 2];

const room = () => kept('cabin hall', (c) => {
  hallOf(c, S, 'dark', { blocks: BLOCKS, end: END, only: 'room' });
  solid(c, S, DOOR.map(([x, y, z]) => [x + Math.sign(x + 5.6) * 0.5, y ? y + 0.5 : 0, z]), '#050924');
  solid(c, S, DOOR, '#5e74cc', sh(0, DOORWAY[2][1], 0, DOORWAY[0][1], '#26388c', 0.6));
  solid(c, S, [[-9.6, 0, END], [-1.6, 0, END], [-1.6, 1.3, END], [-9.6, 1.6, END]], '#c9d5fb');
  halo(c, BACK_GATE[0], BACK_GATE[1] + 26, 230, '#8fa8ff', 0.5, { flat: 0.7 });
});
const shelves = () => kept('cabin shelves', (c) => hallOf(c, S, 'dark', { blocks: BLOCKS, end: END, only: 'shelves' }));

// ── the cabin: a drum of glass that hangs from the roof ──
const [CX, FLOOR, TOP, HALF] = [1318, 452, 142, 410]; // middle, lower and upper rim at the sides, half width
const [LOW, HIGH] = [62, 96]; // how far the rims bulge upwards: they lie above our eyes
const rim = (y, bulge, half = HALF, from = 0, to = 1) => Array.from({ length: 49 }, (_, i) => {
  const a = Math.PI * mix(from, to, i / 48);
  return [CX - half * Math.cos(a), y - bulge * Math.sin(a)];
});
const GLASS = [...rim(FLOOR, LOW), ...rim(TOP, HIGH).reverse()];
const EDGED = matter('#2a3576', '#8f9fe8', '#0b1242', '#ffe2b0');
const cabin = () => art('s9 cabin', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  for (const x of [-300, 0, 300]) form(c, plank(CX + x - 5, -100, 10, 200), '#0a1040', sh(CX + x - 5, 0, CX + x + 6, 0, '#4c5cae', 0.7));
  // warm inside: the wall at the back with a board, a plant, a coat on its hook
  form(c, GLASS, '#8a5a66', sh(CX, 40, CX, 470, '#ffcf8c', 0.85), sh(CX - HALF, 0, CX - 120, 0, '#43285c', 0.85), sh(CX + HALF, 0, CX + 160, 0, '#5a3562', 0.8));
  within(c, (d) => GLASS.forEach(([x, y], i) => d[i ? 'lineTo' : 'moveTo'](x, y)), () => {
    halo(c, CX - 30, 130, 420, '#ffdf9f', 0.6);
    form(c, plank(CX - 330, 128, 150, 108, 5), '#6a4466', sh(CX - 330, 128, CX - 200, 236, '#b5788a', 0.6));
    for (const [x, y, w, h, tint] of [[-316, 140, 40, 30, '#efe0c6'], [-266, 146, 34, 44, '#d9b9c8'], [-222, 138, 30, 30, '#efe0c6'], [-314, 182, 34, 40, '#c9b2dc']]) form(c, plank(CX + x, y, w, h), tint);
    form(c, plank(CX + 250, 300, 74, 90, 6), '#5a3560');
    for (const [a, l] of [[-1.9, 110], [-1.35, 130], [-0.95, 100], [-2.4, 84], [-0.5, 80]]) form(c, oval([CX + 287 + Math.cos(a) * l * 0.5, 300 + Math.sin(a) * l * 0.5], l * 0.55, 13, a), '#3d6a62', sh(CX + 200, 160, CX + 330, 300, '#a9c98a', 0.5));
    form(c, plank(CX - 40, 60, 100, 12, 4), '#3b2348');
    form(c, plank(CX - 30, 72, 80, 7, 2), '#fff6d8');
  });
}, 1);
const front = () => art('s9 cabin glass', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  within(c, (d) => GLASS.forEach(([x, y], i) => d[i ? 'lineTo' : 'moveTo'](x, y)), () => {
    form(c, [[CX - 300, 0], [CX - 210, 0], [CX - 330, 480], [CX - 420, 480]], rgba('#dfe8ff', 0.13));
    form(c, [[CX + 210, 0], [CX + 330, 0], [CX + 210, 480], [CX + 90, 480]], rgba('#dfe8ff', 0.09));
  });
  for (let i = 1; i < 8; i++) { // the bars between the panes stand closer towards the sides
    const a = (Math.PI * i) / 8;
    const x = CX - HALF * Math.cos(a);
    form(c, plank(x - 3.5, TOP - HIGH * Math.sin(a), 7, FLOOR - TOP + (HIGH - LOW) * Math.sin(a)), '#2a2358', sh(x - 3, 0, x + 4, 0, '#ffc98a', 0.4));
  }
  const slab = (y, bulge, thick) => [...rim(y, bulge, HALF + 14), ...rim(y + thick, bulge, HALF + 14).reverse()];
  form(c, [...rim(FLOOR + 30, LOW, HALF + 14), ...rim(FLOOR + 30, -LOW * 0.62, HALF + 14).reverse()], '#0c1444', sh(CX, FLOOR + 90, CX, FLOOR - 10, '#2c3d8e', 0.6)); // its floor from below
  part(c, slab(FLOOR, LOW, 32), EDGED, [CX, 200], { edge: 0.16 });
  part(c, slab(TOP - 26, HIGH, 30), EDGED, [CX - 200, -600], { edge: 0.1 });
  for (const x of [-150, 150]) form(c, oval([CX + x, FLOOR + 40], 46, 7), '#ffe2ae');
}, 1);
/** Where she looks: the middle of her screen */
const SCREEN = [CX + 128, 304];
function sheWatches(ctx, t, look) {
  const seat = [CX - 84, 516, 400];
  part(ctx, plank(seat[0] - 78, seat[1] - 205, 26, 150, 12), matter('#3a2a66', '#b98aa8', '#1a1444', '#ffe0b0'), [CX, 0]);
  personS(ctx, ...seat, { ...CAST.nightWoman, t, sit: 1, arms: 'desk', turn: mix(1, 0.55, look), nod: mix(0.08, -0.5, look), l: 0.55, r: 1, shade: 0.5 });
  part(ctx, plank(CX + 10, 388, 260, 14, 4), matter('#7a4a5c', '#ffc890', '#331c48', '#fff0c8'), [CX, 0]);
  halo(ctx, SCREEN[0], SCREEN[1], 180, P.c2, 0.42 + 0.04 * osc(t, 1.4));
  form(ctx, plank(SCREEN[0] - 5, 340, 10, 50), '#241a4c');
  part(ctx, [[SCREEN[0] - 16, 236], [SCREEN[0] + 8, 228], [SCREEN[0] + 8, 372], [SCREEN[0] - 16, 362]], matter('#2a2a66', '#8fd8f0', '#12123a', '#ecfcff'), [CX - 300, 300]);
  form(ctx, [[SCREEN[0] - 17, 240], [SCREEN[0] - 11, 238], [SCREEN[0] - 11, 361], [SCREEN[0] - 17, 358]], P.c1);
}

// ── her way: from the gate through the aisles to the place under her cabin ──
const ROUTE = [[-5.6, 49.4], [-5.6, 46], [-5.6, 38], [-5.6, 29], [-5.6, 20], [-5.6, 13], [-5, 11.8], [-1.5, 11.6], [-0.8, 12.6], [-0.8, 18], [-0.7, 25], [0, 26], [0.7, 25], [0.8, 18], [0.8, 12.4], [1.4, 11.2], [3, 10.9], [6.9, 10.8]]; // no shelf stands in front of any part of it
const STRANDS = Array.from({ length: 9 }, (_, k) => {
  const random = prng(9070 + k * 31);
  random();
  const [dx, dz] = [1.5 * (random() - 0.5), 1.3 * (random() - 0.5)];
  return ROUTE.flatMap(([x, z], i) => {
    if (!i) return [[x, z]];
    const [px, pz] = ROUTE[i - 1];
    const n = Math.max(2, Math.round(Math.hypot(x - px, z - pz) / 0.7));
    return Array.from({ length: n }, (__, j) => [mix(px, x, (j + 1) / n) + dx * 0.55 + 0.16 * Math.sin((i + j / n) * 2.1 + k), mix(pz, z, (j + 1) / n) + dz * 0.5]);
  });
});
/** Her way up to `far` 0..1, as bright as `on` */
function herWay(ctx, t, far, on) {
  if (far <= 0 || on <= 0) return;
  const pairs = STRANDS.flatMap((strand, k) => {
    const last = Math.floor((strand.length - 1) * clamp(far * 1.06 - 0.007 * k));
    const list = [];
    for (let i = 0; i < last; i++) {
      const pair = seen(S, [[strand[i][0], 0.03, strand[i][1]], [strand[i + 1][0], 0.03, strand[i + 1][1]]]);
      if (pair.length > 1) list.push(Object.assign(pair, { k: S.size(strand[i][0], strand[i][1]), main: k < 2 }));
    }
    return list;
  });
  const thick = ({ k, main }) => Math.max(1, (main ? 0.075 : 0.03) * k);
  glowLines(ctx, pairs.filter(({ main }) => !main), { on: on * 0.6, w: thick, colour: P.g1, glow: P.g3, wide: 4 });
  glowLines(ctx, pairs.filter(({ main }) => main), { on, w: thick, colour: P.g0, glow: P.g2, wide: 7 });
  const strand = STRANDS[0];
  const [hx, hz] = strand[Math.floor((strand.length - 1) * clamp(far))];
  const k = S.size(hx, hz);
  halo(ctx, ...S.to(hx, 0, hz), 2.4 * k, P.g1, 0.85 * on * (1 - lin(0.985, 1, far)), { flat: 0.4 });
}

const WALKERS = [{ x: 5, z: 12.8, way: -1, v: 1.35 }, { x: -16, z: 28.4, way: 1, v: 1.3 }];
const cabinShot = {
  id: '9.06',
  draw(ctx, t, s) {
    const used = s.w('used');
    const far = lin(used - 0.2, s.w('herself') + 0.22, t);
    creep(0.05, (c) => {
      lay(c, room());
      cone(c, [CX, FLOOR + 40, 170], [CX, 1010, 300], { colour: '#ffcf8a', a: 0.34 });
      halo(c, CX, 1008, 420, '#ffbf78', 0.55, { flat: 0.24 });
      herWay(c, t, s2(far) * 0.35 + far * 0.65, 1);
      for (const { x, z, way, v } of WALKERS.slice(1)) walker(c, x + way * v * (t - s.a), z, way, t, v);
      lay(c, shelves());
      glowLines(c, footLights(S, BLOCKS), { w: thin });
      walker(c, WALKERS[0].x - WALKERS[0].v * (t - s.a) * 1.5, WALKERS[0].z, -1, t, WALKERS[0].v * 1.5);
      const [ax, az] = [5.6, 25 - 1.1 * (t - s.a)];
      const p = S.to(ax, 0, az);
      const k = S.size(ax, az);
      halo(c, ...p, 1.8 * k, P.c2, 0.5, { flat: 0.35 });
      robotF(c, ...p, 1.65 * k, { who: SHELL.moon, ph: (1.1 * t) / (ROBOT_STRIDE * 1.65), amp: 1, mind: 1, left: { to: [-90, -520], bend: -1, pose: 'flat' }, right: { to: [90, -520], bend: 1, pose: 'flat' } });
      crate(c, p[0], p[1] - 0.72 * k, 0.62 * k, 0.42 * k, { light: KRAFT.night, label: false });
      halo(c, CX, 290, 640, '#ffb869', 0.3);
      lay(c, cabin());
      sheWatches(c, t, came(t, used - 0.1, 0.7));
      lay(c, front());
    }, BACK_GATE)(ctx, t, s);
  },
};
function walker(c, x, z, way, t, v) {
  const [px, py] = S.to(x, 0, z);
  const h = 1.65 * S.size(x, z);
  halo(c, px, py, h, P.c2, 0.5, { flat: 0.3 });
  robotS(c, px, py, h, { who: SHELL.moon, lamp: [px + way * 200, -400], flip: way < 0, ph: (v * t) / (ROBOT_STRIDE * 1.65), amp: 1, mind: 1, near: { to: [230, -540], bend: 1, pose: 'flat' }, far: { to: [240, -550], bend: 1, pose: 'flat' } });
  crate(c, px + way * h * 0.27, py - h * 0.5, h * 0.4, h * 0.3, { light: KRAFT.night, label: false });
}

/** The last arcs of the arm lie down and are the rim of the cabin */
export const arcToRim = (next) => ({ k: 'fn', lead: 0.45, dur: 1.2, fn(ctx, u, before, after) {
  const to = [CX, FLOOR, HALF + 14];
  flight(ctx, u, before, after, { a: ARM.at, b: to, m: [1000, 540, 640], edge: (r) => oval([0, 0], 0.2 * r, 0.06 * r, 0, 90), // from the shoulder, small, or it would stand there large in one frame
    carrier: (c, [x, y, r], v) => {
      const turn = s2(lin(0.25, 0.85, v));
      for (const [share, late] of [[1, 0], [0.93, 0.05], [1.08, 0.1]]) {
        const go = clamp(turn * 1.1 - late);
        goldArc(c, x, y, r * mix(share, 1, go), mix(ARM.from, -Math.PI, go), mix(ARM.to, 0, go), lin(0.02, 0.2, v) * (1 - lin(0.84, 1, v)), mix(7, 12, go), mix(1, LOW / HALF, go));
      }
    } });
  return next;
} });
/** Back to the gate: that is where the first one rolled in */
export const throughGate = (gate) => () => ({ k: 'fn', lead: 0.5, dur: 1.25, fn(ctx, u, before, after) {
  flight(ctx, u, before, after, { a: BACK_GATE, b: [gate.x + gate.w / 2, gate.y + gate.h / 2, gate.w / 2], m: [960, 520, 760], edge: (r) => plank(-r, -r * 0.8, 2 * r, 1.6 * r),
    carrier: (c, [x, y, r], v) => { // the blue of the night becomes the evening of that day
      const a = lin(0.1, 0.4, v) * (1 - lin(0.52, 0.85, v));
      halo(c, x, y, Math.min(1500, r * 2.1), '#ffca84', 0.95 * a, { op: 'source-over', grain: 0.2 });
      halo(c, x, y + r * 0.2, Math.min(1000, r * 1.2), '#fff0c8', 0.7 * a, { op: 'source-over', grain: 0.2 });
    } });
} });
export const partCabin = (out) => [{ ...cabinShot, out }];
