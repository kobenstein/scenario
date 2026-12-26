// 2.38 and 2.39 · The grey stretch of the road is the top of a desk at night. Paper falls on one pile, and the pile throws the shadow of a skyscraper: windows, a roof, a mast on top.
// The shadow stands up, the lamp goes out, and what is left of the tower are its lit windows: the stars. Up there hang two rings of light that look exactly the same.
// The desk is measured in centimetres: y = 0 is the wood, z goes away from us, the lens hangs over it like a plane over a city.
import { blob, form, H, halo, limb, lin, memo, mix, mixHex, personF, prng, rgba, s2, sh, soft, trace, W, words } from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';
import { smooth, through, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { grassOverUs } from './s2_lying.mjs';
import { above, DARK, landBelow, night, starsSeen } from './s2_outside.mjs';
import { pageOn } from './s2_page.mjs';
import { vanThatWaits, WAY } from './s2_road.mjs';
import { box } from './solid.mjs';
import { betweenTheRings, sheetOnRing, twoRings } from './two_rings.mjs';

const TURN = 2 * Math.PI;
export function deskPlan(s) {
  const [desk, sky] = [timesOf(s, '2.38', '2.39'), timesOf(s, '2.39', '2.40')];
  return {
    a: desk.a, b: sky.a, end: sky.b, paper: desk.w('paper'), lying: desk.w('lying'), desk: desk.w('desk'), lamp: desk.w('paper') - 0.32,
    down: sky.w('down'), wait: sky.w('the wait'), protects: sky.w('protects'), looks: sky.w('looks'), like: sky.w('like'), signature: sky.w('signature'),
  };
}

// ── the desk ──
/** The lens drifts in over the desk and rises a little with the pile */
const overDesk = (t, q) => {
  const u = lin(q.a - 0.6, q.b + 0.5, t);
  return eye({ at: [mix(-2.5, 2.5, u), mix(61, 64, u), mix(-10, -14, u)], pitch: mix(-0.5, -0.475, u), f: 1500 });
};
const PILE = { x: 20, z: 84, wide: 15, deep: 20 };
const DIR = [-0.86, -0.51]; // on the wood, away from the lamp: the way all shadows fall. The pile stands along it
const ACROSS = [0.51, -0.86];
const LAMP = { away: 88, high: 97 }; // how far the lamp is from the middle of the pile, and how high
const lampAt = [PILE.x - LAMP.away * DIR[0], LAMP.high, PILE.z - LAMP.away * DIR[1]];
/** A place on the wood: metres out from the dark side of the pile, and sideways */
const onWood = (out, side) => [PILE.x + (out + PILE.deep / 2) * DIR[0] + side * ACROSS[0], 0, PILE.z + (out + PILE.deep / 2) * DIR[1] + side * ACROSS[1]];
/** Where the shadow of something falls that is `up` high and `side` beside the middle of the pile. from = 0 on its dark side, negative = nearer to the lamp. Returns [out, side] */
const falls = (up, side, from = 0) => {
  const [reach, k] = [LAMP.away + PILE.deep / 2, LAMP.high / (LAMP.high - up)];
  return [(reach + from) * k - reach, side * k];
};
/** The same for any point of the desk */
const cast = ([x, y, z]) => { const k = lampAt[1] / (lampAt[1] - y); return [lampAt[0] + (x - lampAt[0]) * k, 0, lampAt[2] + (z - lampAt[2]) * k]; };

// ── the pile ──
const PACKET = 0.62; // cm, a few sheets that fall together
/** When each packet lies on the pile. The first ones lie there from the beginning */
const FALLS = (q) => memo(`paper falls ${q.a}`, () => {
  const random = prng(2380);
  const list = [];
  const gusts = [q.lamp + 0.16, q.paper + 0.02, q.paper + 0.2, q.paper + 0.36, q.paper + 0.51, q.lying - 0.02, q.lying + 0.14, q.lying + 0.29];
  for (let i = 0; i < 53; i++) {
    const gust = i < 13 ? -1 : Math.floor((i - 13) / 5);
    list.push({ at: gust < 0 ? -1 : gusts[Math.min(7, gust)] + 0.014 * ((i - 13) % 5), out: 0.9 * (random() - 0.5), side: 0.9 * (random() - 0.5), turn: 0.05 * (random() - 0.5), tone: random(), tab: random() < 0.24 ? Math.floor(3 * random()) : -1, tabAt: random() });
  }
  return list;
});
const heightAt = (t, q) => FALLS(q).reduce((sum, { at }) => sum + PACKET * smooth(at - 0.03, at + 0.05, t), 0);
/** The packets that can be seen now, from the lowest up: { packet, low = its height, turn, landed } */
const packets = (t, q) => FALLS(q).flatMap((packet, i) => {
  const down = lin(packet.at - 0.26, packet.at, t);
  return down > 0 ? [{ packet, low: PACKET * i + 36 * (1 - down ** 1.7), turn: packet.turn + 0.4 * (1 - down), landed: down >= 1 }] : [];
});
/** The corners of a packet from above, in the order far dark, far lit, near lit, near dark side. Each [x, z] */
const cornersOf = ({ out, side }, turn) => {
  const [c, s] = [Math.cos(turn), Math.sin(turn)];
  return [[1, -1], [-1, -1], [-1, 1], [1, 1]].map(([u, v]) => {
    const [a, b] = [(u * PILE.deep) / 2, (v * PILE.wide) / 2];
    const [o, w] = [out + a * c - b * s, side + a * s + b * c];
    return [PILE.x + o * DIR[0] + w * ACROSS[0], PILE.z + o * DIR[1] + w * ACROSS[1]];
  });
};
function pile(ctx, see, list, light) {
  const lit = Math.round(8 * light) / 8;
  let top = null;
  for (const [i, { packet, low, turn }] of list.entries()) {
    const corners = cornersOf(packet, turn);
    const up = low + PACKET;
    const wall = (one, two) => { const [a, b] = [corners[one], corners[two]]; return [see([a[0], up, a[1]]), see([b[0], up, b[1]]), see([b[0], low - 0.04, b[1]]), see([a[0], low - 0.04, a[1]])]; };
    const face = (points, tone) => {
      form(ctx, points, tone);
      form(ctx, [points[0], points[1], [points[1][0], points[1][1] + 1.2], [points[0][0], points[0][1] + 1.2]], rgba('#ffffff', 0.34 + 0.2 * light)); // the edge of its upper sheet
      form(ctx, [points[3], points[2], [points[2][0], points[2][1] - 1.7], [points[3][0], points[3][1] - 1.7]], rgba('#2a2462', 0.55));
    };
    face(wall(0, 3), mixHex('#39347e', '#5a54a4', packet.tone)); // the side in the dark
    const front = wall(3, 2);
    face(front, mixHex(mixHex('#6d66a6', '#9d96ca', packet.tone), mixHex('#e09a5c', '#ffdca6', packet.tone), 0.86 * lit));
    if (packet.tab >= 0) { // little flags stick out: sign here
      const [a, b] = [corners[3], corners[2]];
      const at = (share, far, high) => see([mix(a[0], b[0], share) + far * ACROSS[0], high, mix(a[1], b[1], share) + far * ACROSS[1]]);
      const u = 0.1 + 0.75 * packet.tabAt;
      form(ctx, [at(u, 0, low + 0.4), at(u + 0.085, 0, low + 0.4), at(u + 0.085, 1.9, low + 0.1), at(u, 1.9, low + 0.1)], ['#37bde0', '#a48cf0', '#f08aa8'][packet.tab]);
    }
    const next = list[i + 1];
    if (next && next.low - up < 0.12) continue;
    // u goes across the page, v from its head by the lamp to its foot
    const point = (u, v) => { const [x, z] = [0, 1].map((axis) => mix(mix(corners[1][axis], corners[2][axis], u), mix(corners[0][axis], corners[3][axis], u), v)); return see([x, up, z]).slice(0, 2); };
    if (see.at[1] < up) form(ctx, [point(0, 0), point(1, 0), point(1, 1), point(0, 1)], mixHex('#4a4390', '#8d6d94', lit)); // from below
    else pageOn(ctx, point, { seed: i % 7, steps: 16, light: (v) => mix(-0.5, 0.1 - 0.3 * v, light) });
    top = point;
  }
  if (top && light > 0) form(ctx, [top(0, 0), top(1, 0), top(1, 1), top(0, 1)], null, sh(...top(0.5, -0.1), ...top(0.5, 0.9), '#ffcf86', 0.45 * light));
}

// ── the rubber stamp, the last thing that lands on the pile ──
const STAMP = [[-3.1, 0], [3.1, 0], [3.1, 2], [1.1, 2.6], [0.9, 6.4], [2, 7.4], [2.4, 9.2], [1.4, 10.9], [0.3, 11.4], [0.16, 14.6], [-0.16, 14.6], [-0.3, 11.4], [-1.4, 10.9], [-2.4, 9.2], [-2, 7.4], [-0.9, 6.4], [-1.1, 2.6], [-3.1, 2]]; // its shadow: sideways, height. The thin end is the mast of the tower
const stampUp = (t, q) => 42 * (1 - lin(q.desk - 0.36, q.desk + 0.02, t) ** 1.8);
const hasStamp = (t, q) => t > q.desk - 0.36;
function stamp(ctx, see, t, q, high, light) {
  if (!hasStamp(t, q)) return;
  const y = high + stampUp(t, q);
  const [x, z] = [PILE.x, PILE.z];
  const to = ([o, u, r]) => see([x + r, y + u, z - o]);
  const at = (up) => to([0, up, 0]);
  const k = at(5)[2];
  const foot = (high2, wide) => { const [cx, cy] = at(high2); return [cx, cy, wide * k, wide * 0.4 * k]; };
  const [lx, ly, lr, lh] = foot(0, 3.1);
  const [ux, uy, ur, uh] = foot(2, 3.1);
  form(ctx, (c) => { c.ellipse(lx, ly, lr, lh, 0, 0, Math.PI); c.lineTo(ux - ur, uy); c.ellipse(ux, uy, ur, uh, 0, Math.PI, TURN); c.closePath(); }, '#4a3fa0', sh(lx - lr, 0, lx + 0.4 * lr, 0, '#1a1650', 0.85), sh(lx + lr, 0, lx + 0.2 * lr, 0, '#ffb870', 0.7 * light));
  form(ctx, (c) => c.ellipse(ux, uy, ur, uh, 0, 0, TURN), '#7a6cd0', sh(ux - ur, 0, ux + ur, 0, '#352c86', 0.8), sh(ux + ur, uy, ux - 0.2 * ur, uy, '#ffd9a0', 0.85 * light));
  form(ctx, limb([at(2.1).slice(0, 2), at(4.4).slice(0, 2), at(6.8).slice(0, 2)], [1.35 * k, 0.9 * k, 1.1 * k], 14), '#4338a0', sh(at(4)[0] - 1.2 * k, 0, at(4)[0] + 0.3 * k, 0, '#1a1650', 0.85), sh(at(4)[0] + 1.2 * k, 0, at(4)[0] + 0.1 * k, 0, '#ffd9a0', 0.8 * light));
  const [hx, hy] = at(9);
  form(ctx, (c) => c.ellipse(hx, hy, 2.5 * k, 2.35 * k, 0, 0, TURN), '#5a4cc0', sh(hx - 2.4 * k, hy + 1.6 * k, hx + 0.2 * k, hy, '#1a1650', 0.85), sh(hx + 2.5 * k, hy - 2.2 * k, hx - 0.1 * k, hy + 0.2 * k, '#ffe2b0', 0.9 * light));
}

// ── its shadow, a skyscraper ──
/** The points of the shadow, not yet anywhere: each [height, sideways, from]. One list for the pile, one for the stamp, both the same way round */
const towerParts = (t, q, high) => [
  [[0, -PILE.wide / 2, -9], [high, -PILE.wide / 2, 0], [high, PILE.wide / 2, 0], [0, PILE.wide / 2, -9]],
  ...(hasStamp(t, q) ? [STAMP.toReversed().map(([side, up]) => [high + stampUp(t, q) + up, side, -10])] : []),
];
const ROWS = 14;
const COLUMNS = 6;
const LIT = Array.from({ length: ROWS * COLUMNS }, (_, i) => ((i * 7919 + 13) % 101) / 101); // which of its windows are lit, always the same ones
/** When the pile has grown past a row of windows whose upper edge is `up` centimetres high */
const passes = (up, q) => FALLS(q)[Math.ceil((up + 0.8) / PACKET) - 1]?.at ?? Infinity;
/** Light that falls through between the sheets: the lit windows, a row comes on softly once the shadow has reached it. Returns [four points as above, how bright, number] each. Around the place where you stand they are dark */
const windowsOf = (t, q) => LIT.flatMap((own, i) => {
  if (own > 0.72) return [];
  const [row, column] = [Math.floor(i / COLUMNS), i % COLUMNS];
  const [low, up] = [2.2 + 2.2 * row, 3.5 + 2.2 * row];
  const there = smooth(0.04, 0.36, t - passes(up, q));
  if (there <= 0) return [];
  const [a, b] = [0.2, 0.8].map((u) => PILE.wide * ((column + u + 0.35) / (COLUMNS + 0.7) - 0.5));
  const [out, side] = falls((low + up) / 2, (a + b) / 2);
  if (out > 27 && out < 43 && Math.abs(side) < 4.4) return [];
  return [[[[low, a, 0], [low, b, 0], [up, b, 0], [up, a, 0]], there * (0.6 + 0.4 * (own / 0.72)), i]];
});
const windowTone = (bright) => mixHex('#ffae52', '#ffe9ae', Math.round(8 * bright) / 8);

// ── what else lies there ──
const GRAIN = () => memo('grain of the desk', () => {
  const random = prng(2383);
  return Array.from({ length: 240 }, () => { const z = 30 + 160 * random() ** 1.3; return { x: -130 + 260 * random(), z, long: 9 + 40 * random(), wide: 0.12 + 0.24 * random(), bend: 0.9 * (random() - 0.5), dark: random() < 0.6 }; });
});
const SHEETS = [{ x: -36, z: 122, turn: 0.5, seed: 2 }, { x: 54, z: 100, turn: -0.42, seed: 4 }, { x: 47, z: 63, turn: 0.3, seed: 1 }];
function wood(ctx, see, light) {
  const edge = see([0, 0, 190])[1];
  form(ctx, (c) => c.rect(-60, -60, W + 120, edge + 62), DARK, sh(0, edge + 10, 0, edge - 240, '#2b2470', 0.8)); // the dark room behind the desk
  form(ctx, (c) => c.rect(-60, edge, W + 120, H + 120 - edge), '#4a457c', sh(0, edge - 10, 0, edge + 300, '#2a2664', 0.8), sh(0, H + 60, 0, 640, '#2a2664', 0.75));
  if (light > 0) {
    const [x, y, k] = see([34, 0, 93]);
    halo(ctx, x - 14 * k, y, 104 * k, '#8a3f5c', 0.95 * light, { flat: 0.56, op: 'source-over', grain: 0.18 });
    halo(ctx, x - 6 * k, y, 78 * k, '#dd8038', 0.9 * light, { flat: 0.54, op: 'source-over', grain: 0.18 });
    halo(ctx, x + 4 * k, y - 2 * k, 48 * k, '#ffc46a', 0.8 * light, { flat: 0.54, op: 'source-over', grain: 0.2 });
  }
  const line = (x0, x1, z, bend) => Array.from({ length: 9 }, (_, i) => [mix(x0, x1, i / 8), z + bend * Math.sin((i / 8) * Math.PI), Math.sin((i / 8) * Math.PI)]);
  for (const { x, z, long, wide, bend, dark } of GRAIN()) {
    const points = line(x, x + long, z, bend);
    form(ctx, [...points.map(([a, b, thick]) => see([a, 0, b + (wide / 2) * thick])), ...points.toReversed().map(([a, b, thick]) => see([a, 0, b - (wide / 2) * thick]))], rgba(dark ? '#251a52' : '#ffdcae', (dark ? 0.32 : 0.12) * mix(0.8, 1, light)));
  }
  for (const z of [40, 68, 95, 126, 160]) {
    const [a, b, c, d] = [see([-190, 0, z + 0.22]), see([190, 0, z + 0.22]), see([190, 0, z - 0.22]), see([-190, 0, z - 0.22])];
    form(ctx, [a, b, c, d], rgba('#1a1446', 0.75));
    form(ctx, [d, c, [c[0], c[1] + 2.4], [d[0], d[1] + 2.4]], rgba('#ffdcae', 0.16 + 0.12 * light));
  }
  form(ctx, (c) => c.rect(-60, edge - 3, W + 120, 7), rgba(mixHex('#7d6cb4', '#e0a884', Math.round(8 * light) / 8), 0.6));
}
/** A thing on the wood that stands upright: its shadow as an outline of points [x, y, z] */
const throws = (ctx, see, points, a) => form(ctx, (c) => blob(c, points.map((point) => see(cast(point))), { k: 0.3 }), rgba('#1d1650', a));
function lyingAround(ctx, see, t, light) {
  // a mug, as far away as a cooling tower, and its steam
  const mug = [-55, 150];
  const [mx, my, mk] = see([mug[0], 0, mug[1]]);
  const [, ty] = see([mug[0], 10.5, mug[1]]);
  form(ctx, [see(cast([mug[0] - 3, 0, mug[1] + 4])), see(cast([mug[0] - 3, 10, mug[1] + 4])), see(cast([mug[0] + 3, 10, mug[1] - 4])), see(cast([mug[0] + 3, 0, mug[1] - 4]))], rgba('#1d1650', 0.55 * light));
  for (let i = 0; i < 9; i++) {
    const rise = (0.13 * t + i / 9) % 1;
    halo(ctx, mx + 10 * Math.sin(1.1 * t + 5 * rise) * rise + 26 * rise, ty - 8 - 210 * rise, 22 + 54 * rise, '#b9a8e6', 0.3 * smooth(0, 0.16, rise) * (1 - rise) ** 1.3, { op: 'source-over', grain: 0.08 });
  }
  form(ctx, (c) => { c.ellipse(mx + 5.2 * mk, mix(ty, my, 0.45), 2.9 * mk, 3.1 * mk, 0, 0, TURN); c.ellipse(mx + 5.2 * mk, mix(ty, my, 0.45), 1.7 * mk, 1.9 * mk, 0, TURN, 0, true); }, '#2f5f8e', sh(mx + 8 * mk, 0, mx + 4 * mk, 0, '#ffc98a', 0.7 * light));
  form(ctx, (c) => { c.moveTo(mx - 4.9 * mk, ty); c.lineTo(mx - 4.4 * mk, my); c.ellipse(mx, my, 4.4 * mk, 1.7 * mk, 0, Math.PI, 0, true); c.lineTo(mx + 4.9 * mk, ty); c.closePath(); }, '#2c5f94', sh(mx - 5 * mk, 0, mx + 1 * mk, 0, '#161a5c', 0.9), sh(mx + 5 * mk, 0, mx + 1.4 * mk, 0, '#ffc98a', 0.75 * light));
  form(ctx, (c) => c.ellipse(mx, ty, 4.9 * mk, 1.8 * mk, 0, 0, TURN), '#6f93c8', sh(mx - 5 * mk, 0, mx + 5 * mk, 0, '#2a3a8a', 0.7));
  form(ctx, (c) => c.ellipse(mx, ty + 0.25 * mk, 4.2 * mk, 1.4 * mk, 0, 0, TURN), '#22123c', sh(mx + 4 * mk, ty, mx, ty, '#a8643e', 0.6 * light));
  // two books, a cliff in the dark
  for (const [y, wide, tone, dark, turn] of [[0, 25, '#54479e', '#221d60', 0.24], [5, 21, '#2f6a92', '#152a66', 0.1]]) {
    const [bx, bz] = [70, 152];
    const [c, s] = [Math.cos(turn), Math.sin(turn)];
    const to = ([o, u, r]) => see([bx + r * c + o * s, y + u, bz + r * s - o * c]);
    const [dx, dz] = [see.at[0] - bx, see.at[2] - bz];
    const from = [-(dz * c - dx * s), see.at[1] - y, dx * c + dz * s];
    box(ctx, to, from, [[-8, 8], [0, 5], [-wide / 2, wide / 2]], { out: [tone, ([a, , , d]) => sh(d[0], d[1] + 4, a[0], a[1], dark, 0.8), ([a, b]) => sh(b[0], 0, a[0], 0, '#ffc98a', 0.3 * light)], left: [tone, ([a, b]) => sh(a[0], 0, b[0], 0, '#ffd9a0', 0.5 * light)], right: dark, top: [mixHex(tone, '#ffffff', 0.16), ([a, b, c2]) => sh(a[0], a[1], c2[0], b[1], '#ffc98a', 0.4 * light)] });
  }
  for (const { x, z, turn, seed } of SHEETS) {
    const [c, s] = [Math.cos(turn), Math.sin(turn)];
    const point = (lift) => (u, v) => { const [a, b] = [(u - 0.5) * 15, (0.5 - v) * 20]; return see([x + a * c - b * s + DIR[0] * lift, 0, z + a * s + b * c + DIR[1] * lift]).slice(0, 2); };
    const under = point(0.8);
    form(ctx, [under(0, 0), under(1, 0), under(1, 1), under(0, 1)], rgba('#1a1446', 0.4));
    pageOn(ctx, point(0), { seed, steps: 14, light: () => mix(-0.55, -0.12, light) });
  }
  // a pencil, long as a felled tree
  const [tip, end] = [[-60, 71], [-29, 88]];
  const at = (u, up = 0) => { const p = see([mix(tip[0], end[0], u), 0.45 + up, mix(tip[1], end[1], u)]); return [p[0], p[1]]; };
  const k = see([-45, 0, 79])[2];
  form(ctx, limb([0, 0.5, 1].map((u) => see([mix(tip[0], end[0], u) + DIR[0], 0, mix(tip[1], end[1], u) + DIR[1]]).slice(0, 2)), [0.44 * k, 0.44 * k], 12), rgba('#1a1446', 0.5));
  form(ctx, limb([at(0.13), at(0.55), at(0.9)], [0.5 * k, 0.5 * k, 0.48 * k], 12), '#2f8fa6', sh(...at(0.4, -0.8), ...at(0.4, 0.5), '#0e2f62', 0.85), sh(...at(0.62, 1), ...at(0.6, 0.1), '#c9f4ff', 0.3 + 0.6 * light));
  form(ctx, limb([at(0.88), at(0.93)], [0.52 * k, 0.52 * k], 6), '#c9a24a');
  form(ctx, limb([at(0.94), at(1)], [0.49 * k, 0.46 * k], 6), '#d9809a');
  form(ctx, limb([at(0), at(0.14)], [0.05 * k, 0.49 * k], 10), '#e9cfa6', sh(...at(0.05, -0.8), ...at(0.05, 0.5), '#8f6a6a', 0.7));
  form(ctx, limb([at(-0.005), at(0.035)], [0.04 * k, 0.13 * k], 6), '#1a1446');
}
/** Low mist over the wood, as over land that we see from a plane */
const mist = () => soft('mist over the desk', 900, 240, (c) => {
  for (const [x, y, r, flat, a] of [[300, 130, 250, 0.2, 0.5], [560, 110, 290, 0.17, 0.6], [440, 150, 180, 0.24, 0.5], [700, 140, 160, 0.2, 0.4]]) halo(c, x, y, r, '#c3b2ea', a, { flat, op: 'source-over', grain: 0.1 });
}, 9, 4);
function wisps(ctx, t, q) {
  for (const [x, y, wide, a, speed] of [[-240, 560, 900, 0.34, 20], [1240, 742, 1000, 0.36, -26], [420, 912, 1150, 0.42, 34]]) {
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.drawImage(mist(), x + speed * (t - q.a), y, wide, 0.27 * wide);
    ctx.restore();
  }
}
/** You, as small as a chess piece, on the wood before the pile. The shadow comes and lies down over you */
const YOU = [-18, 61.5];
function youDownHere(ctx, see, t, covered, light) {
  const [x, y, k] = see([YOU[0], 0, YOU[1]]);
  if (covered < 1 && light > 0) throws(ctx, see, [[YOU[0] - 1 * ACROSS[0], 0, YOU[1] - 1 * ACROSS[1]], [YOU[0] - 0.9 * ACROSS[0], 4.4, YOU[1] - 0.9 * ACROSS[1]], [YOU[0], 5.5, YOU[1]], [YOU[0] + 0.9 * ACROSS[0], 4.4, YOU[1] + 0.9 * ACROSS[1]], [YOU[0] + ACROSS[0], 0, YOU[1] + ACROSS[1]]], 0.8 * light * (1 - covered));
  const l = mix(0.2, 0.95, light * (1 - 0.8 * covered));
  personF(ctx, x, y, 5.8 * k, { t, look: CAST.you, back: 1, turn: 0.35, nod: -1.7, arms: 'down', l: 0.25, r: Math.round(l * 12) / 12, shade: Math.round(12 * mix(0.35, 0.7, covered)) / 12 });
}

/** 2.38. shadow 0 = without the shadow (it stands up in the passage), lamp 0..1 = the lamp goes out, things 0..1 = everything that lies on the wood comes out of the dark, you 0..1 */
export function deskPicture(ctx, t, s, { shadow = 1, shaded = shadow, lamp = 1, things = 1, you = 1, under = null } = {}) {
  const q = deskPlan(s);
  const see = overDesk(t, q);
  const light = smooth(q.lamp, q.lamp + 0.22, t) * lamp;
  wood(ctx, see, light);
  const high = heightAt(t, q);
  const list = packets(t, q);
  if (things > 0) {
    ctx.save();
    ctx.globalAlpha *= things;
    lyingAround(ctx, see, t, light);
    ctx.restore();
  }
  if (light > 0 && shadow > 0) {
    const put = ([up, side, from]) => see(onWood(...falls(up, side, from))).slice(0, 2);
    for (const { low, landed } of list) if (!landed && low < 46) form(ctx, [[low, -7.5, -20], [low, 7.5, -20], [low, 7.5, 0], [low, -7.5, 0]].map(put), rgba('#17144a', 0.2 * light * shadow * smooth(46, 34, low))); // paper in the air has its shadow too, it comes from far away
    form(ctx, (c) => { for (const part of towerParts(t, q, high)) trace(c, part.map(put)); }, rgba('#17144a', 0.94 * light * shadow));
    for (const [points, bright] of windowsOf(t, q)) form(ctx, points.map(put), rgba(windowTone(bright), bright * light * shadow));
  }
  if (under) under(ctx); // the shadow that begins to stand up still lies below you and the pile
  if (you > 0) {
    ctx.save();
    ctx.globalAlpha *= you;
    youDownHere(ctx, see, t, smooth(23.5, 26.5, high) * shaded, light);
    ctx.restore();
  }
  if (things > 0) {
    ctx.save();
    ctx.globalAlpha *= things;
    pile(ctx, see, list, light);
    stamp(ctx, see, t, q, high, light);
    ctx.restore();
  }
  wisps(ctx, t, q);
  halo(ctx, 60, 90, 900, '#0b0c38', 0.62, { op: 'source-over', grain: 0.12 });
  halo(ctx, 1880, 1030, 620, '#0b0c38', 0.5, { op: 'source-over', grain: 0.12 });
}

/** 2.37 → 2.38: we come down on the grey road until there is nothing but its surface. The van that waits there leaves the picture, it gets night, and the surface is the top of a desk */
export const roadIsADesk = {
  k: 'fn',
  lead: 0.56,
  dur: 1.12,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const share = s2(u);
    const size = Math.exp(Math.log(11) * share);
    const closer = 1.045;
    const seen = [960 + (1068 - 960) * closer, 560 + (797 - 560) * closer];
    const now = [mix(seen[0], 1120, share), mix(seen[1], 600, share)];
    const place = [[seen[0], seen[1], 100], [now[0], now[1], 100 * size]].map(([x, y, r]) => ({ x, y, r }));
    const road = (draw) => through(ctx, ...place, (c) => through(c, { x: 960, y: 560, r: 100 }, { x: 960, y: 560, r: 100 * closer }, draw));
    through(ctx, ...place, before);
    const dark = smooth(0.12, 0.7, u);
    form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), rgba('#0c0d38', 0.86 * dark));
    // the surface itself: first grey stone, then grey wood. It grows over its own edges
    const more = mix(46, 58, smooth(0.45, 0.85, u)) + 90 * smooth(0.6, 1, u);
    const put = ([x, y]) => [now[0] + (960 + (x - 960) * closer - seen[0]) * size, now[1] + (560 + (y - 560) * closer - seen[1]) * size];
    const part = WAY.slice(116, 290);
    const beside = part.map(([x, y], i) => { const [a, b] = [part[Math.max(0, i - 2)], part[Math.min(part.length - 1, i + 2)]]; const long = Math.hypot(b[0] - a[0], b[1] - a[1]); return [[x, y], [-(b[1] - a[1]) / long, (b[0] - a[0]) / long]]; });
    const edge = (side) => beside.map(([[x, y], [nx, ny]]) => put([x + side * more * nx, y + side * more * ny]));
    ctx.save();
    ctx.beginPath();
    trace(ctx, [...edge(-1), ...edge(1).toReversed()]);
    ctx.clip();
    ctx.globalAlpha *= smooth(0.12, 0.46, u);
    deskPicture(ctx, t, s, { things: smooth(0.42, 0.72, u), you: smooth(0.4, 0.52, u) });
    ctx.restore();
    if (u >= 0.86) return;
    ctx.save();
    ctx.globalAlpha *= smooth(0, 0.14, u); // it stands in the old picture too, at the same place
    road((c) => vanThatWaits(c, dark));
    ctx.restore();
  },
};

// ── the two rings ──
/** How far the camera has come up between the two: it waits below, and with "the wait that protects" it rises */
const riseAt = (t, q) => 0.06 * lin(q.b, q.wait, t) * (1 - smooth(q.wait - 0.1, q.like, t)) + smooth(q.wait - 0.25, q.signature - 0.05, t);
export const ringsLens = (t, q) => betweenTheRings(Math.min(1, riseAt(t, q)), { drift: 0.2 * Math.sin(0.4 * (t - q.b)) });
/** "From down here": for these words we lie in the grass, and with "the wait" we get up */
const lyingThere = (ctx, lens, t, q, lit) => grassOverUs(ctx, lens, t, { down: q.b + 0.02, up: q.wait - 0.04, lit });
/** Where the paper on the right ring is on the screen, as point(u, v). off 0..1 = how far it has slid over the edge */
export const ringsSheet = (t, s, off) => sheetOnRing(ringsLens(t, deskPlan(s)), t, { off });
/** sheet 0..1 = the paper on the right ring, off = how far it has slid over the edge, word 0..1 = what is written over them, lit = light of both rings */
export function ringsPicture(ctx, t, s, { sheet = 1, off = 0, word = 1, lit = 1 } = {}) {
  const q = deskPlan(s);
  const see = ringsLens(t, q);
  night(ctx, see, t);
  landBelow(ctx, above(see), t);
  twoRings(ctx, see, t, { lit: [lit, lit], there: [1, sheet], off, nod: -0.1 + 0.08 * Math.sin(0.8 * t), note: smooth(q.like, q.like + 0.5, t) * (0.5 + 0.5 * Math.sin(2.2 * t)) });
  lyingThere(ctx, see, t, q, lit);
  if (word <= 0) return;
  ctx.save();
  ctx.globalAlpha *= word;
  const label = (list, x) => words(ctx, t, list, x, 176, { size: 84, lead: 0, dur: 0.32 });
  label([{ w: 'PROTECTS', t: q.protects }, { w: 'YOU', t: q.protects + 0.34 }], 208);
  label([{ w: 'NEEDS', t: q.like + 0.24 }, { w: 'A', t: q.signature - 0.24 }, { w: 'SIGNATURE', t: q.signature - 0.12 }], 1052);
  ctx.restore();
}

/** 2.38 → 2.39: the shadow of the pile gets up from the wood like a tower that is raised. The lamp goes out, the desk sinks away below us, and the lit windows drift apart: they are the stars */
export const shadowIsTheNight = {
  k: 'fn',
  lead: 0.66,
  dur: 1.36,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const q = deskPlan(s);
    const [see, high, lens] = [overDesk(t, q), heightAt(t, q), ringsLens(t, q)];
    const sinks = 1240 * lin(0.36, 0.8, u) ** 2.2;
    // the tower: from where the shadow lies to where it stands, turned about its foot
    const turned = smooth(0, 0.46, u);
    const lying = ([up, side, from]) => see(onWood(...falls(up, side, from)));
    const [foot, along] = [see(onWood(0, 0)), see(onWood(40, 0))];
    const lies = Math.atan2(along[1] - foot[1], along[0] - foot[0]);
    const now = mix(lies, 1.5 * Math.PI, turned);
    const [fx, fy] = [mix(foot[0], 800, turned), mix(foot[1], 1030, turned) + 0.3 * sinks];
    const point = (place) => {
      const [x, y] = lying(place);
      const [dx, dy] = [x - foot[0], y - foot[1]];
      const own = [dx * Math.cos(lies) + dy * Math.sin(lies), dy * Math.cos(lies) - dx * Math.sin(lies)];
      const [a, b] = [mix(own[0], 20 * Math.max(-0.5, place[0]), turned), mix(own[1], -20 * place[1], turned)];
      return [fx + a * Math.cos(now) - b * Math.sin(now), fy + a * Math.sin(now) + b * Math.cos(now)];
    };
    const over = smooth(0, 0.18, u); // it gets up from below you and the pile, so its picture over them comes little by little
    const tower = (c, a) => form(c, (p) => { for (const part of towerParts(t, q, high)) trace(p, part.map(point)); }, rgba(mixHex('#17144a', DARK, Math.round(12 * smooth(0.4, 0.8, u)) / 12), a * (1 - smooth(0.62, 0.9, u))));
    night(ctx, lens, t, { stars: smooth(0.72, 1, u) });
    if (sinks < 1200) {
      ctx.save();
      ctx.translate(0, sinks);
      deskPicture(ctx, t, s, {
        shadow: 0, shaded: 1, lamp: 1 - smooth(0.26, 0.5, u),
        under: over < 1 && ((c) => {
          tower(c, 0.94);
          for (const [corners, bright] of windowsOf(t, q)) form(c, corners.map(point), rgba(windowTone(bright), bright));
        }),
      });
      ctx.restore();
      ctx.save(); // the night comes down over it from above
      ctx.globalAlpha *= smooth(0.42, 0.68, u);
      night(ctx, lens, t, { stars: smooth(0.72, 1, u) });
      ctx.restore();
    }
    tower(ctx, over);
    twoRings(ctx, lens, t, { lit: [smooth(0.64, 0.96, u), smooth(0.64, 0.96, u)], a: smooth(0.6, 0.78, u) });
    // every window drifts to a star of its own
    const stars = starsSeen(lens);
    for (const [corners, bright, i] of windowsOf(t, q)) {
      const late = 0.14 * LIT[(i * 13) % LIT.length];
      const drift = smooth(0.4 + late, 0.84 + late, u);
      const quad = corners.map(point);
      const [mx, my] = [0, 1].map((axis) => quad.reduce((sum, corner) => sum + corner[axis], 0) / 4);
      const star = stars[(i * 37) % stars.length];
      const [x, y] = [mix(mx, star[0], drift), mix(my, star[1], drift)];
      const small = mix(1, 0.1, smooth(0, 0.7, drift));
      ctx.fillStyle = rgba(mixHex(windowTone(bright), '#eef6ff', Math.round(12 * drift) / 12), over * bright * (1 - 0.3 * drift) * (1 - smooth(0.95, 1, u)));
      ctx.beginPath();
      if (small > 0.24) trace(ctx, quad.map(([px, py]) => [x + (px - mx) * small, y + (py - my) * small]));
      else ctx.arc(x, y, mix(4.5, star[2], smooth(0.6, 1, drift)), 0, TURN);
      ctx.fill();
    }
    lyingThere(ctx, lens, t, q, smooth(0.64, 0.96, u));
  },
};
