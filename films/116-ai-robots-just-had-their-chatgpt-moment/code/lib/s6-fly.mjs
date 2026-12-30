// The flight through a round thing that both pictures have. Here neither picture ever shows its own edge, and the new one opens over several frames instead of one.
import { clamp, H, lin, s2, trace, W, zoomTo } from '../../../../bausatz/index.mjs';
import { oval, put } from './matter.mjs';
import { lookOn, looking, seenIn } from './s4.mjs';

const STILL = { s: 1, x: 0, y: 0 };
const PACE = 0.5; // how fast it still flies in the middle, where the two pictures change over
const SWAP = 0.15; // half of the time in which the new picture opens, as a share of the whole flight

/** 0..1, quick on the way there and on the way on, unhurried in the middle */
export function passing(u) {
  const half = (x) => x * x * (3 - PACE - (2 - PACE) * x);
  return u < 0.5 ? half(2 * u) / 2 : 1 - half(2 - 2 * u) / 2;
}
/** Between which places the thing may be when it is r large, so that the picture round it still fills the frame */
const room = ([x, y, own], r) => {
  const s = r / own;
  return [[W - (W - x) * s, x * s], [H - (H - y) * s, y * s]];
};
/** The place nearest to m, and if need be a larger size, at which both pictures cover the frame */
function meeting(a, b, m, beyond) {
  for (let r = Math.max(m[2], a[2], b[2]); ; r *= 1.04) {
    const ways = beyond ? [room(b, r)] : [room(a, r), room(b, r)];
    const span = [0, 1].map((axis) => [Math.max(...ways.map((way) => way[axis][0])), Math.min(...ways.map((way) => way[axis][1]))]);
    if (span.every(([low, high]) => low <= high + 0.01)) return [...span.map(([low, high], axis) => clamp(m[axis], low, Math.max(low, high))), r];
  }
}
/** The same look, moved so far that the picture covers the frame */
function covering({ s, x, y }) {
  const large = Math.max(1, s);
  return { s: large, x: clamp(x, W - W * large, 0), y: clamp(y, H - H * large, 0) };
}
/** How many times the outline has to be enlarged round `spot` until the frame lies inside it */
function reach(outline, [x, y]) {
  const inner = Math.min(...outline.map(([px, py], i) => {
    const [dx, dy] = [outline[(i + 1) % outline.length][0] - px, outline[(i + 1) % outline.length][1] - py];
    const along = clamp(-(px * dx + py * dy) / (dx * dx + dy * dy || 1));
    return Math.hypot(px + along * dx, py + along * dy);
  }));
  return (1.05 * Math.hypot(Math.max(x, W - x), Math.max(y, H - y))) / Math.max(1, inner);
}

/**
 * a = where the thing is in the old picture, b = in the new one, m = where one would like them to meet, large. Each is [x, y, r].
 * edge(r) = its outline round the origin, from which the new picture opens. carrier(ctx, [x, y, r], v) = the thing itself on top of both, v = 0.5 where they meet
 * beyond = the old picture is painted beyond its own edges, so that it may be moved freely
 */
export function flight(ctx, u, before, after, { a, b, m, edge = (r) => oval([0, 0], r, r, 0, 90), carrier = null, beyond = false }) {
  const v = passing(u);
  const meet = meeting(a, b, m, beyond);
  const oldWay = zoomTo(STILL, lookOn(a, meet), Math.min(1, 2 * v));
  const newWay = zoomTo(lookOn(b, meet), STILL, Math.max(0, 2 * v - 1));
  const spot = v < 0.5 ? seenIn(oldWay, a) : seenIn(newWay, b);
  const open = lin(0.5 - SWAP, 0.5 + SWAP, u);
  const oldLook = v < 0.5 ? oldWay : lookOn(a, spot);
  if (open < 1) looking(ctx, beyond ? oldLook : covering(oldLook), before);
  if (open > 0) {
    ctx.save();
    if (open < 1) {
      const outline = edge(spot[2]);
      ctx.beginPath();
      trace(ctx, put(outline, spot, 0, 0.75 * (reach(outline, spot) / 0.75) ** s2(open)));
      ctx.clip();
    }
    looking(ctx, v < 0.5 ? lookOn(b, spot) : covering(newWay), after); // on the way in the old picture still lies behind it
    ctx.restore();
  }
  carrier?.(ctx, spot, v);
}
