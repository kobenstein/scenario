// Place three, row 4.01: a boiler cellar. The lump from the coffee table lies on a shovel among real coal, and it does not shine like the others. The shovel comes up with it, it turns its end to us, and the windings in there are a 3.
// The way out leads through the mouth of the furnace: its glow is the low sun over the sea.
import { art, blob, circlePts, clamp, form, halo, limb, lin, memo, mix, mixHex, orb, osc, prng, rgba, s2, scaled, sh, W } from '../../../../bausatz/index.mjs';
import { crumbs, lump } from './coal.mjs';
import { AMBER } from './look.mjs';
import { rollEnd } from './s4a_numbers.mjs';
import { ALL, box, contact, H, way } from './s4a_parts.mjs';

export const MOUTH = [1486, 420, 178]; // the opening of the furnace: middle, half its width
/** The arch, outline from the lower left corner */
export const arch = (x, y, r) => [[x - r, y + r * 1.02], ...Array.from({ length: 25 }, (_, i) => [x - Math.cos((i / 24) * Math.PI) * r, y - Math.sin((i / 24) * Math.PI) * r * 0.94]), [x + r, y + r * 1.02]];

const wall = () => art('4a cellar', W + 200, H + 200, (c) => { // bricks, floor, furnace front: everything that never moves
  c.translate(100, 100);
  const random = prng(404);
  form(c, box(-100, -100, W + 200, 800), '#2b1a20', orb(1486, 430, 900, '#a24a24', 0.75), sh(-100, 0, 900, 300, '#0e0a14', 0.85));
  for (let row = 0; row < 15; row++) {
    for (let i = -1; i < 22; i++) {
      const [x, y] = [i * 96 + (row % 2) * 48 - 40, row * 47 - 60];
      const near = Math.exp(-(((x - 1450) / 620) ** 2) - ((y - 430) / 420) ** 2);
      form(c, box(x + 3, y + 3, 90, 41), mixHex(['#3a2329', '#452a2c', '#33202a'][Math.floor(random() * 3)], '#b85a2c', 0.62 * near), sh(x + 90, 0, x + 40, 0, near > 0.1 ? AMBER.light : '#5a3a40', x < 1400 ? 0.42 * near + 0.05 : 0), sh(0, y + 46, 0, y + 20, '#120b12', 0.6));
    }
  }
  // the floor: bricks laid flat, they run towards the furnace
  const at = (u, v) => { const k = 1 / (1 + 2.6 * v); return [1300 + (u - 1300) * k * 1.9, 640 + 560 * k ** 1.25]; };
  form(c, [[-100, 640], [W + 100, 640], [W + 100, H + 100], [-100, H + 100]], '#1a1016', orb(1420, 660, 900, '#a8502a', 0.6));
  for (let j = 0; j < 15; j++) {
    for (let i = -12; i < 24; i++) {
      const [v0, v1] = [(j / 15) ** 1.4 * 3.4, ((j + 0.9) / 15) ** 1.4 * 3.4];
      const [u0, u1] = [i * 128 + (j % 2) * 64, i * 128 + (j % 2) * 64 + 118];
      const [a, b, d, e] = [at(u0, v1), at(u1, v1), at(u1, v0), at(u0, v0)];
      if (b[0] < -100 || a[0] > W + 100) continue;
      const near = Math.exp(-(((a[0] - 1420) / 560) ** 2) - ((a[1] - 690) / 230) ** 2);
      form(c, [a, b, d, e], mixHex(random() > 0.5 ? '#2c1b21' : '#35212a', '#c4652f', 0.7 * near), sh(0, a[1], 0, a[1] + 12, AMBER.light, 0.5 * near + 0.04));
    }
  }
  // the furnace: an iron front with rivets, the door stands open to the right
  const [mx, my, r] = MOUTH;
  form(c, box(mx - r - 108, my - r - 130, 2 * r + 216, r * 2 + 190), '#1c1720', sh(mx - r - 108, 0, mx - r + 60, 0, '#5a4650', 0.5), sh(0, my + r + 60, 0, my - 40, '#0a080d', 0.7), orb(mx, my, r * 1.8, '#b5562a', 0.6));
  for (let i = 0; i < 9; i++) for (const y of [my - r - 108, my + r + 36]) form(c, circlePts(mx - r - 84 + i * ((2 * r + 168) / 8), y, 9, 14), '#40323a', orb(mx - r - 84 + i * 65 + 2, y + (y < my ? 6 : -6), 8, AMBER.base, 0.7));
  form(c, arch(mx, my, r + 20), '#3b2a2c', orb(mx, my, r * 1.4, AMBER.base, 0.8));
  form(c, [[mx + r + 26, my - r * 0.9], [mx + r + 180, my - r * 1.12], [mx + r + 196, my + r * 1.3], [mx + r + 26, my + r * 1.02]], '#241b22', sh(mx + r + 20, 0, mx + r + 130, 0, AMBER.base, 0.85));
  form(c, limb([[mx + r + 120, my - 20], [mx + r + 170, my + 6]], [9, 9], 10), '#4b3a3e');
}, 1);
const HEAP = memo('4a heap', () => { const random = prng(77); return Array.from({ length: 120 }, (_, i) => { const u = random(); const high = Math.exp(-(((u * 1500 - 360) / 430) ** 2)); return { x: -180 + 1500 * u, y: 1030 - high * 420 * Math.sqrt(random()) - 60 * random(), r: 34 + 44 * random(), a: random() * 6.28, n: 6 + (i % 3) }; }).sort((p, q) => p.y - q.y); });
const stone = (ctx, x, y, r, a, n, shine) => { // real coal: hard facets that shine
  const pts = Array.from({ length: n }, (_, i) => { const v = a + (i / n) * 6.283; const q = r * (0.78 + 0.26 * Math.abs(Math.sin(i * 2.3 + a * 5))); return [x + Math.cos(v) * q, y + Math.sin(v) * q * 0.82]; });
  form(ctx, pts, '#171019', sh(x + r, y - r * 0.4, x - r * 0.2, y + r * 0.2, '#c2673a', 0.7 * shine), sh(x - r, y + r, x, y, '#07050a', 0.8));
  const i = Math.floor(a * 3) % n;
  form(ctx, [pts[i], pts[(i + 1) % n], [x + r * 0.1, y - r * 0.05]], mixHex('#241a24', '#ffcf9a', 0.55 * shine));
};
export function fire(ctx, t, [x, y, r] = MOUTH) {
  form(ctx, arch(x, y, r), '#f58a35', orb(x, y + r * 0.55, r * 1.25, AMBER.core, 0.95), sh(0, y - r * 1.05, 0, y - r * 0.2, '#8a2f18', 0.75));
  ctx.save();
  ctx.beginPath();
  arch(x, y, r).forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
  ctx.clip();
  for (let i = 0; i < 9; i++) { // tongues of fire
    const [fx, w, high] = [x - r * 0.95 + (i / 8) * r * 1.9, r * 0.24, r * (0.75 + 0.45 * osc(t, 1.7 + (i % 3) * 0.4, i, 1.4))];
    const lean = 0.18 * r * Math.sin(t * 3.1 + i * 1.8);
    const foot = y + r * 1.05;
    form(ctx, (c) => blob(c, [[fx - w, foot, 1], [fx - w * 0.75, foot - high * 0.45], [fx + lean, foot - high, 1], [fx + w * 0.8, foot - high * 0.4], [fx + w, foot, 1]]), i % 2 ? '#ffb85c' : '#ffe0a0', sh(0, foot - high, 0, foot - high * 0.3, '#ff8a3a', 0.8));
  }
  for (let i = 0; i < 12; i++) form(ctx, circlePts(x - r + (i / 11) * 2 * r, y + r * 1.02, r * 0.14, 7, i), '#5a2418', orb(x - r + (i / 11) * 2 * r, y + r * 0.92, r * 0.12, '#ffd08a', 0.9));
  ctx.restore();
}

export const LAST = (t, s) => { const m = when(s); const up = s2(lin(m.a + 0.05, m.a + 2.6, t)); return { x: mix(700, 860, up), y: mix(560, 476, up) + 5 * osc(t, 1, 4, 1.5), w: mix(360, 560, up) }; };
export const when = (s) => ({ a: s.a, lump: s.w('lump'), coal: s.w('coal') });
/** Row 4.01 */
export function cellar(ctx, t, s) {
  const m = when(s);
  const up = s2(lin(m.a + 0.05, m.a + 2.6, t));
  const { x, y, w } = LAST(t, s);
  const flick = 0.88 + 0.12 * Math.sin(t * 9.1) * Math.sin(t * 5.3);
  const [px, py] = [-34 * up, 26 * up]; // the camera rises a little with the shovel
  ctx.save();
  ctx.translate(px, py);
  ctx.drawImage(wall(), -100, -100, W + 200, H + 200);
  fire(ctx, t);
  halo(ctx, MOUTH[0], MOUTH[1] + 40, 760, AMBER.base, 0.42 * flick, { grain: 0.4 });
  halo(ctx, MOUTH[0] - 60, 720, 700, AMBER.base, 0.4 * flick, { flat: 0.24 });
  // the heap, and the long shadows it throws towards us
  form(ctx, (c) => blob(c, [[-200, 1100], [-120, 760], [160, 610], [420, 590], [760, 800], [1180, 1010], [900, 1240], [-200, 1240]]), '#0f0a12');
  HEAP.forEach((h, i) => stone(ctx, h.x, h.y, h.r, h.a + 0.03 * Math.sin(i) * up, h.n, clamp(0.25 + (h.x + 200) / 1300) * flick));
  ctx.restore();

  // the shovel, seen from the front: blade, socket and the long handle out of the picture on the right
  const k = w / 360;
  const [sx, sy] = [x + 20 * k, y + 0.29 * w];
  const tilt = -0.05 + 0.05 * up + 0.012 * Math.sin(t * 2.3);
  contact(ctx, mix(sx, sx - 260, up), mix(sy + 60, 1010, up), 420, '#07050a', mix(0.5, 0.7, up), 0.22);
  scaled(ctx, sx, sy, k, (c) => {
    form(c, limb([[250, 26], [560, 120], [1100, 330]], [19, 24, 30]), '#6d3f2a', sh(0, -20, -20, 60, '#ffb978', 0.75), sh(500, 260, 520, 150, '#1c0f12', 0.85));
    form(c, limb([[196, 8], [330, 50]], [34, 26]), '#4c4550', sh(260, -10, 250, 50, '#ffc890', 0.8), sh(250, 90, 260, 30, '#120e16', 0.8));
    const blade = [[-330, -34, 1], [-250, -76], [40, -92], [226, -60, 1], [262, 12], [220, 60, 1], [-60, 96], [-352, 62, 1], [-372, 14]];
    form(c, (q) => blob(q, blade), '#4a4350', sh(270, -80, -120, 40, '#f0a468', 0.75), sh(-380, 80, 0, 0, '#191420', 0.85));
    form(c, (q) => blob(q, [[-352, 62, 1], [-60, 96], [220, 60, 1], [216, 78], [-60, 116], [-354, 80]]), '#a88a80', sh(-360, 0, 60, 0, '#2a222c', 0.8));
  }, tilt);
  const beside = [[-196, 40, 58, 0.4], [-120, 74, 44, 2.1], [178, 44, 54, 1.2], [110, 76, 46, 3.3], [-250, 66, 34, 5], [30, 86, 40, 4.1]];
  for (const [dx, dy, r, a] of beside.slice(0, 3)) stone(ctx, x + dx * k, y + dy * k, r * k, a, 7, 0.9 * flick);
  // what does not fit slides off the edge
  const spill = memo('4a spill', () => { const random = prng(19); return Array.from({ length: 26 }, () => ({ dx: -360 + 620 * random(), at: random() * 1.7, r: 8 + 22 * random(), v: random() - 0.5, a: random() * 6 })); });
  for (const { dx, at, r, v, a } of spill) {
    const q = t - m.a - at;
    if (q < 0 || q > 0.9) continue;
    stone(ctx, sx + dx * k + v * 190 * q, sy + 60 * k + 1500 * q * q, r * k * 0.8, a + q * 6, 6, 0.8);
  }
  // the one that does not shine
  const open = s2(lin(m.lump - 0.6, m.coal - 0.05, t));
  const show = s2(lin(m.lump - 0.05, m.coal, t));
  lump(ctx, x, y, w, { roll: 0.5 + 0.55 * open, light: mix(-2.75, -0.35, s2(lin(m.a + 0.2, m.a + 1.2, t))), colour: AMBER.light, power: 0.95, back: '#7a4a2a', open: open * 0.96, rot: 0.06 * Math.sin(t * 2.3) * up });
  if (show > 0) {
    ctx.save();
    ctx.translate(x + mix(0.18, 0, open) * w, y);
    ctx.globalAlpha *= Math.min(1, show * 3);
    rollEnd(ctx, w * mix(0.3, 0.43, show), { glow: 0.55 + 0.45 * show, three: Math.max(0.05, show) });
    ctx.restore();
    halo(ctx, x, y, w * 0.8, AMBER.base, 0.3 * show, { grain: 0.4 });
  }
  for (const [dx, dy, r, a] of beside.slice(3)) stone(ctx, x + dx * k, y + dy * k, r * k, a, 7, 0.9 * flick);
  if (up < 1) crumbs(ctx, sx - 120, sy + 70 * k, 380 * k, { count: 18, a: 0.8 * (1 - up), size: 7, colour: AMBER.light, seed: 8 });
  for (let i = 0; i < 16; i++) { // sparks from the fire
    const v = (t * 0.32 + i * 0.137) % 1;
    form(ctx, circlePts(MOUTH[0] - 120 - 700 * v * (0.3 + 0.7 * ((i * 0.37) % 1)) + 24 * Math.sin(t * 3 + i), MOUTH[1] + 120 - 330 * v - 60 * ((i * 0.61) % 1), 3.6 * (1 - v) + 0.8, 8), rgba('#ffd79a', 0.85 * (1 - v)));
  }
  form(ctx, ALL, null, sh(0, H + 120, 0, 860, '#08050a', 0.6));
}
/** Into 4.02: we fly through the mouth of the furnace, and its glow is the sun. suns(t) = where the sun stands in the next picture */
export const throughFire = (sunAt) => way(0.35, 0.95, (ctx, u, { before, after, t, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const [mx, my, r] = [MOUTH[0] - 34, MOUTH[1] + 26, MOUTH[2]];
  const v = s2(u);
  const z = Math.exp(v * Math.log(13));
  const [sx, sy] = sunAt(t, next);
  const [cx, cy] = [mix(mx, sx, v), mix(my, sy, v)];
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(z, z);
  ctx.translate(-mx, -my);
  before(ctx);
  ctx.beginPath();
  arch(mx, my, r).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.clip();
  ctx.translate(mx, my);
  ctx.scale(1 / z, 1 / z);
  const back = mix(0.42, 1, v); // the terrace is still far away behind the fire
  ctx.scale(back, back);
  ctx.translate(-sx, -sy);
  const seen = s2(lin(0.3, 0.75, u));
  const flares = s2(lin(0, 0.24, u)); // the fire flares up until there is nothing but light in the mouth
  if (flares >= 1) after(ctx);
  halo(ctx, sx, sy, 2100, '#ffb45c', flares * (1 - seen), { op: 'source-over', grain: 0.2 });
  halo(ctx, sx, sy, 1300, AMBER.core, flares * (1 - seen), { op: 'source-over', grain: 0.2 });
  ctx.restore();
  return null;
});
