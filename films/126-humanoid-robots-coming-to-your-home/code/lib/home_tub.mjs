// The bathtub seen steeply from above: tiles, window light across the floor, room for a cat on its bottom
import { blob, form, limb, mix, mixHex, orb, plate, prng, rgba, sh, W, H } from '../../../../bausatz/index.mjs';
import { flatPicture, PAD, smooth } from './home_stage.mjs';
import { lightOf } from './home_light.mjs';

const K = 740; // px per metre
const [STEEP, SIDE] = [0.88, 0.47]; // how much of the ground and of the height the slanted view leaves
const TUB = { a: 0.875, b: 0.38, rim: 0.6, floor: 0.14 };
const MIDDLE = [W / 2, H / 2 - 30];
const at = (X, y, Z) => [MIDDLE[0] + X * K, MIDDLE[1] - (Z * STEEP + (y - TUB.rim) * SIDE) * K];
/** An oval of the tub at a height: a, b = half its length and width in metres */
const oval = (a, b, y, grow = 0) => (q) => q.ellipse(...at(0, y, 0), a * K + grow, b * STEEP * K + grow, 0, 0, 7);
/** Light of the window on the ground: four panes, thrown slantwise. X, Z in metres → 0..1 */
const panes = (X, Z) => {
  const x = X - (Z - 0.2) * 0.42;
  const inside = (from, to, value, soft) => smooth(from - soft, from + soft, value) * (1 - smooth(to - soft, to + soft, value));
  const soft = 0.018 + 0.02 * Math.max(0, 0.9 - Z);
  let light = inside(-1.72, 0.02, x, soft) * inside(-0.02, 2, Z, soft);
  light *= 1 - 0.85 * inside(-0.64, -0.59, x, soft);
  light *= 1 - 0.85 * inside(0.44, 0.49, Z, soft);
  return light;
};

function paintBack(ctx, L) {
  const ground = (px, py) => [(px - MIDDLE[0]) / K, -((py - MIDDLE[1]) / K - TUB.rim * SIDE) / STEEP]; // screen → floor
  const size = [W + 2 * PAD, H + 2 * PAD];
  const paint = (value, stops, options) => ctx.drawImage(plate(...size, (x, y) => value(...ground(x - PAD, y - PAD)), stops, options), -PAD, -PAD);
  paint((X, Z) => 0.3 + 0.2 * Z - 0.08 * Math.abs(X + 0.3), L.floor, { grain: 0.34, seed: 21 });
  // tiles
  const tile = 0.45;
  for (let i = -5; i < 5; i++) for (let j = -4; j < 4; j++) {
    const r = prng(77 + i * 31 + j * 911); r();
    const [x0, y0] = at(i * tile, 0, (j + 1) * tile);
    const [x1, y1] = at((i + 1) * tile, 0, j * tile);
    form(ctx, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], (i + j) % 2 ? rgba(L.wall[0][1], 0.3) : rgba(L.cool, 0.05 + 0.06 * r()));
  }
  paint((X, Z) => panes(X, Z) * (0.75 + 0.1 * Z), L.wet, { grain: 0.5, step: 2, seed: 22 });
  for (let i = -5; i < 5; i++) { const [x] = at(i * tile, 0, 0); form(ctx, [[x - 5, -PAD], [x + 5, -PAD], [x + 5, H + PAD], [x - 5, H + PAD]], rgba(L.wall[0][1], 0.7), sh(x + 5, 0, x + 1, 0, L.cool, 0.5)); }
  for (let j = -4; j < 5; j++) { const [, y] = at(0, 0, j * tile); form(ctx, [[-PAD, y - 4], [W + PAD, y - 4], [W + PAD, y + 4], [-PAD, y + 4]], rgba(L.wall[0][1], 0.7), sh(0, y + 4, 0, y, L.cool, 0.5)); }
  // shadow of the tub, away from the window
  form(ctx, (q) => blob(q, [at(-0.78, 0, 0.1), at(-0.5, 0, 0.42), at(0.7, 0, 0.36), at(1.16, 0, -0.12), at(1.08, 0, -0.42), at(0.5, 0, -0.6), at(-0.3, 0, -0.5), at(-0.72, 0, -0.22)]), rgba(L.wall[0][1], 0.82));
  for (const X of [-0.42, 0.42]) { const [x, y] = at(X, 0, -0.2); form(ctx, (q) => blob(q, [[x - 20, y - 60, 1], [x + 20, y - 60, 1], [x + 22, y - 14], [x + 34, y, 1], [x - 34, y, 1], [x - 22, y - 14]]), L.brass[0], sh(x - 30, 0, x + 6, 0, L.brass[1])); }
  paintShell(ctx, L);
  // rim and inside
  const [dark, body, lit] = L.white;
  form(ctx, oval(TUB.a, TUB.b, TUB.rim), lit, sh(...at(-0.9, 0.6, 0.3), ...at(-0.2, 0.6, 0), L.key), sh(...at(0.95, 0.6, -0.2), ...at(0.3, 0.6, 0), body));
  form(ctx, oval(TUB.a - 0.05, TUB.b - 0.05, TUB.rim), mixHex(dark, body, 0.35),
    sh(...at(0, 0.6, 0.36), ...at(0, 0.6, -0.02), mixHex(dark, L.shadow, 0.55)), sh(...at(-0.85, 0.6, -0.1), ...at(-0.45, 0.6, 0), mixHex(dark, L.shadow, 0.3)), sh(...at(0.86, 0.6, 0), ...at(0.5, 0.6, -0.02), lit));
  ctx.save();
  ctx.beginPath();
  oval(TUB.a - 0.05, TUB.b - 0.05, TUB.rim)(ctx);
  ctx.clip();
  // bottom: the light that falls in reaches its near half
  form(ctx, oval(0.66, 0.27, TUB.floor), body, sh(...at(0, 0.14, 0.29), ...at(0.05, 0.14, 0.06), dark), sh(...at(0.56, 0.14, -0.34), ...at(0.05, 0.14, -0.02), lit), sh(...at(0.62, 0.14, -0.24), ...at(0.34, 0.14, -0.08), L.key), sh(...at(-0.66, 0.14, 0), ...at(-0.44, 0.14, 0), dark));
  form(ctx, (q) => q.ellipse(...at(-0.5, 0.14, 0), 0.034 * K, 0.028 * K, 0, 0, 7), L.brass[0], sh(...at(-0.46, 0.14, -0.02), ...at(-0.51, 0.14, 0), L.brass[2]));
  form(ctx, (q) => q.ellipse(...at(-0.5, 0.14, 0), 0.018 * K, 0.014 * K, 0, 0, 7), L.wall[0][1]);
  ctx.restore();
  // tap over the left end, with two handles
  const reach = [at(-0.99, 0.72, 0.02), at(-0.84, 0.76, 0.02), at(-0.7, 0.68, 0.02)];
  form(ctx, (q) => blob(q, limb(reach, [0.038 * K, 0.034 * K, 0.03 * K], 30)), L.brass[1], sh(0, reach[0][1] - 26, 0, reach[0][1] + 4, L.brass[2]), sh(0, reach[0][1] + 34, 0, reach[0][1] + 4, L.brass[0]));
  for (const Z of [0.15, -0.12]) {
    const [x, y] = at(-0.93, 0.68, Z);
    form(ctx, (q) => q.ellipse(x, y, 30, 26, 0, 0, 7), L.brass[1], sh(x - 24, y - 24, x + 4, y + 4, L.brass[2]), sh(x + 26, y + 26, x + 4, y + 4, L.brass[0]));
    for (const turn of [0.5, 2.07]) form(ctx, (q) => q.ellipse(x, y, 27, 6, turn, 0, 7), L.brass[2], sh(x + 26, y + 20, x, y, L.brass[1]));
  }
}

/** Outside of the tub under the near rim */
function paintShell(ctx, L) {
  const [dark, body, lit] = L.white;
  const [left, right] = [at(-TUB.a, TUB.rim, 0), at(TUB.a, TUB.rim, 0)];
  const foot = at(0, 0.06, -0.24);
  form(ctx, (q) => {
    q.moveTo(...left);
    q.bezierCurveTo(left[0] + 20, left[1] + 190, left[0] + 200, foot[1], foot[0] - 280, foot[1]);
    q.lineTo(foot[0] + 280, foot[1]);
    q.bezierCurveTo(right[0] - 200, foot[1], right[0] - 20, right[1] + 190, ...right);
    q.closePath();
  }, body, sh(0, foot[1] + 10, 0, foot[1] - 220, dark), sh(right[0], 0, right[0] - 560, 0, dark), sh(left[0], 0, left[0] + 260, 60, lit));
}
function paintFront(ctx, L) {
  const [, body, lit] = L.white;
  ctx.save();
  ctx.beginPath();
  ctx.rect(-PAD, MIDDLE[1], W + 2 * PAD, H);
  ctx.clip();
  ctx.beginPath();
  ctx.rect(-PAD, -PAD, W + 2 * PAD, H + 2 * PAD);
  oval(TUB.a - 0.05, TUB.b - 0.05, TUB.rim)(ctx);
  ctx.clip('evenodd');
  paintShell(ctx, L);
  form(ctx, oval(TUB.a, TUB.b, TUB.rim), lit, sh(...at(-0.9, 0.6, 0.3), ...at(-0.2, 0.6, 0), L.key), sh(...at(0.95, 0.6, -0.2), ...at(0.3, 0.6, 0), body));
  ctx.restore();
}

/**
 * tubAbove({ light, x, y, zoom }) → { L, at, back(ctx), front(ctx) }. What lies in the tub goes between back and front.
 * at.cat { x, y, k = px per metre } the spot on the bottom where a cat sleeps · at.rim(u) a point on the near rim, u 0 left … 1 right · at.tap
 * x, y, zoom move the whole picture around the middle of the frame. For the curtain in front of it: drape(ctx, 0, 1920, -40, 1150, { closed })
 */
export function tubAbove({ light = 'dawn', x = 0, y = 0, zoom = 1 } = {}) {
  const move = { x, y, zoom };
  const seen = ([px, py]) => ({ x: W / 2 + x + (px - W / 2) * zoom, y: H / 2 + y + (py - H / 2) * zoom, k: K * zoom });
  return {
    L: lightOf(light).L,
    at: {
      cat: seen(at(0.08, TUB.floor, -0.03)),
      tap: seen(at(-0.7, 0.68, 0.02)),
      rim: (u) => seen(at(-TUB.a * Math.cos(u * Math.PI), TUB.rim, -TUB.b * Math.sin(u * Math.PI))),
    },
    back(ctx) { flatPicture(ctx, 'tub from above', light, paintBack, move); },
    front(ctx) { flatPicture(ctx, 'tub from above, front', light, paintFront, move); },
  };
}
