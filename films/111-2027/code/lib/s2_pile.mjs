// 2.38 · The pile of paper on the desk and what its shadow is: a skyscraper with lit windows, a step in its roof, a mast on top.
// Centimetres: y = 0 is the wood, z goes away from us. The lamp stands behind the pile on the right, out of the picture, so the shadow comes towards us.
import { form, halo, limb, lin, memo, mix, mixHex, prng, rgba, sh, trace } from '../../../../bausatz/index.mjs';
import { smooth } from './passage.mjs';
import { pageOn } from './s2_page.mjs';

const PILE = { x: 20, z: 84, wide: 15, deep: 20 };
export const DIR = [-0.86, -0.51]; // on the wood, away from the lamp: the way all shadows fall. The pile stands along it
export const ACROSS = [0.51, -0.86];
export const LAMP = { away: 88, high: 97, light: 1 }; // how far it is from the middle of the pile, how high, how bright
const lampAt = [PILE.x - LAMP.away * DIR[0], LAMP.high, PILE.z - LAMP.away * DIR[1]];
/** Where the shadow of any point of the desk falls */
export const cast = ([x, y, z]) => { const k = lampAt[1] / (lampAt[1] - y); return [lampAt[0] + (x - lampAt[0]) * k, 0, lampAt[2] + (z - lampAt[2]) * k]; };
/** The same for the pile: [height, sideways from its middle, from = 0 on its dark side, negative = nearer to the lamp]. The lamp may have moved. Returns [out, side] from the foot of the dark side */
const falls = ([up, side, from = 0], lamp) => {
  const [reach, k] = [lamp.away + PILE.deep / 2, lamp.high / Math.max(0.5, lamp.high - up)];
  return [(reach + from) * k - reach, side * k];
};
const onWood = ([out, side]) => [PILE.x + (out + PILE.deep / 2) * DIR[0] + side * ACROSS[0], 0, PILE.z + (out + PILE.deep / 2) * DIR[1] + side * ACROSS[1]];
/** An outline on the wood as we see it, cut off where it runs behind our eye */
const inFront = (see, points) => points.flatMap((point, i) => {
  const next = points[(i + 1) % points.length];
  const [here, there] = [see(point)[3] - 12, see(next)[3] - 12];
  const cut = here > 0 !== there > 0 ? [see(point.map((value, axis) => mix(value, next[axis], here / (here - there))))] : [];
  return [...(here > 0 ? [see(point)] : []), ...cut].map(([x, y]) => [x, y]);
});

// ── the packs ──
const LAYER = 0.62; // a few sheets that lie together
const LAYERS = 11;
const PACK = LAYER * LAYERS;
/** From the lowest pack up: when it lands (the first one lies there from the beginning), how it lies, its size, the paper band that holds it. The last one is smaller, a clip keeps it together */
const PACKS = (q) => memo(`packs of paper ${q.a}`, () => {
  const random = prng(2380);
  return [
    { at: q.a - 9, out: 0, side: 0.2, turn: 0.02, wide: 15, deep: 20, band: '#7466cc' },
    { at: q.paper + 0.04, out: 0.3, side: -0.4, turn: -0.045, wide: 15, deep: 20, band: '#b8688c' },
    { at: q.paper + 0.42, out: -0.3, side: 0.3, turn: 0.05, wide: 15, deep: 20, band: '#4f78b8' },
    { at: q.lying + 0.08, out: 0.1, side: -0.2, turn: -0.025, wide: 15, deep: 20, band: '#7466cc' },
    { at: q.desk + 0.03, out: 0.6, side: 0.1, turn: 0.04, wide: 11, deep: 15.6, band: null },
  ].map((pack, i) => ({
    ...pack, rests: i * PACK, seed: (3 * i + 1) % 7,
    layers: Array.from({ length: LAYERS }, () => ({ out: 0.55 * (random() - 0.5), side: 0.55 * (random() - 0.5), tone: random(), tab: random() < 0.2 ? Math.floor(3 * random()) : -1, tabAt: random() })),
  }));
});
/** Where a pack is: null = not to be seen yet. It drops from above the picture, gives a small hop and lies still */
function stateOf(pack, t) {
  const down = lin(pack.at - 0.36, pack.at, t);
  if (down <= 0) return null;
  const since = Math.max(0, t - pack.at);
  return { low: mix(58, pack.rests, down ** 1.9) + 0.55 * Math.abs(Math.sin(19 * since)) * Math.exp(-11 * since), turn: pack.turn + 0.24 * (1 - down) };
}
/** How high the shadow of the pile says it is: it grows softly, a little before and after each pack has landed */
const grown = (t, pack) => PACK * smooth(pack.at - 0.22, pack.at + 0.3, t);
export const pileHigh = (t, q) => PACKS(q).reduce((sum, pack) => sum + grown(t, pack), 0);

/** The corners of a layer from above, in the order far dark, far lit, near lit, near dark side. Each [x, z] */
const cornersOf = (pack, turn, layer) => {
  const [c, s] = [Math.cos(turn), Math.sin(turn)];
  return [[1, -1], [-1, -1], [-1, 1], [1, 1]].map(([u, v]) => {
    const [a, b] = [(u * pack.deep) / 2 + layer.out, (v * pack.wide) / 2 + layer.side];
    const [o, w] = [pack.out + a * c - b * s, pack.side + a * s + b * c];
    return [PILE.x + o * DIR[0] + w * ACROSS[0], PILE.z + o * DIR[1] + w * ACROSS[1]];
  });
};
/** covered 0..1 = how near the next pack is above it: its upper sheet gets dark, but it stays where it is, for the packs do not lie exactly on each other */
function drawPack(ctx, see, pack, { low, turn }, lit, covered) {
  const wall = (corners, one, two, foot, head) => { const [a, b] = [corners[one], corners[two]]; return [see([a[0], head, a[1]]), see([b[0], head, b[1]]), see([b[0], foot - 0.04, b[1]]), see([a[0], foot - 0.04, a[1]])]; };
  const face = (points, tone) => {
    form(ctx, points, tone);
    form(ctx, [points[0], points[1], [points[1][0], points[1][1] + 1.2], [points[0][0], points[0][1] + 1.2]], rgba('#ffffff', 0.34 + 0.2 * lit)); // the edge of its upper sheet
    form(ctx, [points[3], points[2], [points[2][0], points[2][1] - 1.7], [points[3][0], points[3][1] - 1.7]], rgba('#2a2462', 0.55));
  };
  if (see.at[1] < low) { // from below we see its underside
    const under = cornersOf(pack, turn, pack.layers[0]);
    form(ctx, under.map(([x, z]) => see([x, low, z])), '#3d3684');
  }
  for (const [i, layer] of pack.layers.entries()) {
    const corners = cornersOf(pack, turn, layer);
    const [foot, head] = [low + i * LAYER, low + (i + 1) * LAYER];
    face(wall(corners, 0, 3, foot, head), mixHex('#39347e', '#5a54a4', layer.tone)); // the side in the dark
    face(wall(corners, 3, 2, foot, head), mixHex(mixHex('#6d66a6', '#9d96ca', layer.tone), mixHex('#e09a5c', '#ffdca6', layer.tone), 0.86 * lit));
    if (layer.tab >= 0) { // little flags stick out: sign here
      const [a, b] = [corners[3], corners[2]];
      const at = (share, far, high) => see([mix(a[0], b[0], share) + far * ACROSS[0], high, mix(a[1], b[1], share) + far * ACROSS[1]]);
      const u = layer.tabAt < 0.5 ? 0.06 + 0.5 * layer.tabAt : 0.34 + 0.55 * layer.tabAt;
      form(ctx, [at(u, 0, foot + 0.4), at(u + 0.085, 0, foot + 0.4), at(u + 0.085, 1.9, foot + 0.1), at(u, 1.9, foot + 0.1)], ['#37bde0', '#a48cf0', '#f08aa8'][layer.tab]);
    }
  }
  const straight = cornersOf(pack, turn, { out: 0, side: 0 });
  const high = low + PACK;
  /** On the upper sheet: u goes across the page, v from its head by the lamp to its foot */
  const point = (corners) => (u, v) => { const [x, z] = [0, 1].map((axis) => mix(mix(corners[1][axis], corners[2][axis], u), mix(corners[0][axis], corners[3][axis], u), v)); return see([x, high, z]).slice(0, 2); };
  const top = point(cornersOf(pack, turn, pack.layers.at(-1)));
  if (see.at[1] > high) {
    const own = lit * (1 - covered);
    pageOn(ctx, top, { seed: pack.seed, steps: 16, light: (v) => mix(mix(-0.5, 0.1 - 0.3 * v, lit), -0.74, covered) });
    if (own > 0) form(ctx, [top(0, 0), top(1, 0), top(1, 1), top(0, 1)], null, sh(...top(0.5, -0.1), ...top(0.5, 0.9), '#ffcf86', 0.45 * own));
  }
  if (!pack.band) return;
  const out = 0.32; // the band lies on the paper
  const at = (share, height) => { const [a, b] = [straight[3], straight[2]]; return see([mix(a[0], b[0], share) + out * ACROSS[0], height, mix(a[1], b[1], share) + out * ACROSS[1]]); };
  const band = [at(0.41, high + 0.1), at(0.59, high + 0.1), at(0.59, low), at(0.41, low)];
  form(ctx, band, mixHex(mixHex(pack.band, '#2a2468', 0.45), pack.band, lit), sh(band[1][0] + 6, 0, band[0][0], 0, mixHex(pack.band, '#ffe0b0', 0.55), 0.6 * lit), sh(0, band[2][1], 0, mix(band[2][1], band[1][1], 0.6), '#2a2468', 0.5));
  if (see.at[1] > high) {
    const over = point(straight);
    form(ctx, [over(0, 0.41), over(0, 0.59), over(1, 0.59), over(1, 0.41)], mixHex(mixHex(pack.band, '#2a2468', 0.4), mixHex(pack.band, '#ffe0b0', 0.3), Math.round(16 * lit * (1 - covered)) / 16));
  }
}

// ── the clip on the smallest pack: a black body on the edge of the paper, and one of its two wires stands up ──
const CLIP = { from: -1.9, body: [[-1.7, -0.7], [1.7, -0.7], [1.05, 1.5], [-1.05, 1.5]], wire: [[-0.62, 1.3], [-0.6, 3.6], [-0.42, 5.6], [0, 6.2], [0.42, 5.6], [0.6, 3.6], [0.62, 1.3]] }; // [sideways, height above the paper]
function clip(ctx, see, high, lit) {
  const at = (o) => ([side, up]) => { const [x, , z] = onWood([o, side]); return see([x, high + up, z]); };
  const [near, far] = [at(CLIP.from + 0.9), at(CLIP.from - 0.9)];
  const k = near([0, 0])[2];
  form(ctx, CLIP.body.map(far), '#1b174c');
  const [a, b, c, d] = CLIP.body.map(near);
  form(ctx, [d, c, far(CLIP.body[2]), far(CLIP.body[3])], mixHex('#2e2870', '#d8a070', 0.6 * lit));
  form(ctx, [a, b, c, d], '#211c58', sh(a[0], 0, mix(a[0], b[0], 0.6), 0, '#5b4fb4', 0.5));
  form(ctx, limb(CLIP.wire.map(at(CLIP.from)).map(([x, y]) => [x, y]), [0.13 * k, 0.13 * k], 40), mixHex('#8d86c8', '#ffe2ae', lit));
}

/** The whole pile. light 0..1 = the lamp shines on it */
export function pile(ctx, see, t, q, light) {
  const lit = Math.round(8 * light) / 8;
  const packs = PACKS(q).map((pack) => [pack, stateOf(pack, t)]).filter(([, state]) => state);
  for (const [i, [pack, state]] of packs.entries()) drawPack(ctx, see, pack, state, lit, packs[i + 1] ? 1 - smooth(0, 15, packs[i + 1][1].low - state.low - PACK) : 0);
  const [last, state] = packs.at(-1);
  if (!last.band) clip(ctx, see, state.low + PACK, lit);
}

// ── its shadow ──
/** The parts of the shadow, each a list of [height, sideways, from] */
function towerOf(t, q) {
  const packs = PACKS(q);
  const body = packs.slice(0, -1).reduce((sum, pack) => sum + grown(t, pack), 0);
  const high = body + grown(t, packs.at(-1));
  const parts = [[[0, -7.5, -9], [body, -7.5, 0], [body, 7.5, 0], [0, 7.5, -9]]];
  if (high > body) {
    const comes = (high - body) / PACK;
    parts.push([[0, -5.5, -9], [high, -5.5, -1.6], [high, 5.5, -1.6], [0, 5.5, -9]]);
    parts.push(CLIP.body.map(([side, up]) => [high + comes * up, side, CLIP.from]).toReversed());
    parts.push(limb(CLIP.wire.map(([side, up]) => [side, comes * up]), [0.3, 0.3], 24).map(([side, up]) => [high + up, side, CLIP.from]).toReversed());
  }
  return parts;
}
/** The shadow of the pile. a = how dark */
export function pileShadow(ctx, see, t, q, { lamp = LAMP, a = 1 } = {}) {
  const put = (points) => inFront(see, points.map((point) => onWood(falls(point, lamp))));
  form(ctx, (c) => { for (const part of towerOf(t, q)) { const points = put(part); if (points.length > 2) trace(c, oneWay(points)); } }, rgba('#17144a', a));
}
/** All outlines of one path have to go round the same way, else they cut holes into each other */
const oneWay = (points) => (points.reduce((sum, [x, y], i) => { const [nx, ny] = points[(i + 1) % points.length]; return sum + x * ny - nx * y; }, 0) < 0 ? points.toReversed() : points);
const ROWS = 14;
const COLUMNS = 6;
const LIT = Array.from({ length: ROWS * COLUMNS }, (_, i) => ((i * 7919 + 13) % 101) / 101); // which of its windows are lit, always the same ones
/** Light that falls through between the sheets: the lit windows, a row comes on softly once the shadow has reached it. Returns { quad = four corners on the screen, middle, bright 0..1, i } each. Around the place where you stand they are dark */
export const windowsOf = (see, t, q, lamp = LAMP) => LIT.flatMap((own, i) => {
  if (own > 0.72) return [];
  const [row, column] = [Math.floor(i / COLUMNS), i % COLUMNS];
  const [low, up] = [2.2 + 2.2 * row, 3.5 + 2.2 * row];
  const pack = PACKS(q)[Math.min(4, Math.floor((up + 0.6) / PACK))];
  const [a, b] = [0.2, 0.8].map((u) => PILE.wide * ((column + u + 0.35) / (COLUMNS + 0.7) - 0.5));
  if (!pack.band && Math.max(-a, b) > 5) return [];
  const there = smooth(0.12 + 0.05 * (row % 3), 0.5 + 0.05 * (row % 3), t - pack.at);
  if (there <= 0) return [];
  const [out, side] = falls([(low + up) / 2, (a + b) / 2], LAMP);
  if (out > 27 && out < 43 && Math.abs(side) < 4.4) return [];
  const quad = [[low, a], [low, b], [up, b], [up, a]].map((point) => see(onWood(falls(point, lamp))));
  if (quad.some((corner) => corner[3] < 12)) return [];
  return [{ quad: quad.map(([x, y]) => [x, y]), middle: [0, 1].map((axis) => quad.reduce((sum, corner) => sum + corner[axis], 0) / 4), bright: there * (0.6 + 0.4 * (own / 0.72)), i }];
});
/** Always the same number between 0 and 1 for window i */
export const ownOf = (i) => LIT[(i * 13) % LIT.length];
export const windowTone = (bright) => mixHex('#ffae52', '#ffe9ae', Math.round(8 * bright) / 8);
/** The warm light of the lamp on the wood, before anything lies on it */
export function lampOnWood(ctx, see, light) {
  if (light <= 0) return;
  const [x, y, k, deep] = see([34, 0, 93]);
  if (deep < 30) return;
  halo(ctx, x - 14 * k, y, 104 * k, '#8a3f5c', 0.95 * light, { flat: 0.56, op: 'source-over', grain: 0.18 });
  halo(ctx, x - 6 * k, y, 78 * k, '#dd8038', 0.9 * light, { flat: 0.54, op: 'source-over', grain: 0.18 });
  halo(ctx, x + 4 * k, y - 2 * k, 48 * k, '#ffc46a', 0.8 * light, { flat: 0.54, op: 'source-over', grain: 0.2 });
}
