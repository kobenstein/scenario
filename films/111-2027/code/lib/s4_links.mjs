// The links of the great chain in 4.28 and 4.29. A chain hangs in the world along a way on the ground: every other link stands upright, the ones between lie flat, so that we look at their edge.
// Every link is a picture with real light on its round bars; onto the screen it comes through the camera, so that near ones are large and each one holds the next.
import { art, clamp, form, lin, mix, P, plate, s2, sh, trace } from '../../../../bausatz/index.mjs';
import { type } from './s3_teile.mjs';
import { inTiles } from './s4_tiles.mjs';

/** In metres: half the straight part, radius of the round ends (both in the middle of the bar), radius of the bar. A taut chain has 48 m from link to link. */
const [STRAIGHT, BEND, BAR] = [17, 11.5, 4.5];
export const PITCH = 48;
const PAGE = { k: 13, wide: 70, high: 36 }; // px per metre, metres
const [PW, PH] = [PAGE.wide * PAGE.k, PAGE.high * PAGE.k];
const FROM_BELOW = 0.31; // we look up at the chain: of a lying link the near bar is seen a little higher than the far one

/** From the edge that the horizon warms, over the shade, to the light */
const TONES = {
  cyan: [[0, '#ffb070'], [0.05, '#c98085'], [0.12, '#0b2a5c'], [0.3, P.c4], [0.52, P.c3], [0.72, P.c2], [0.89, P.c1], [1, P.c0]],
  gold: [[0, '#ff9a5c'], [0.05, '#b06a4a'], [0.12, '#5a3420'], [0.28, P.g4], [0.46, P.g3], [0.68, P.g2], [0.88, P.g1], [1, P.g0]],
};
/** x, y = how far a point lies beside the middle of the bar, in parts of its radius (y down). The light comes from the upper left, and the bright horizon shines on the lower edge */
function lightAt(x, y) {
  const long = Math.hypot(x, y);
  const [ox, oy] = long > 1 ? [x / long, y / long] : [x, y];
  const lit = -0.4 * ox - 0.66 * oy + 0.62 * Math.sqrt(Math.max(0, 1 - ox * ox - oy * oy));
  return mix(0.13 + 0.87 * clamp(lit) ** 1.2, 0, s2(lin(0.66, 0.98, 0.22 * ox + 0.98 * oy)));
}
/** A long round shape. a = half its straight part, r = radius of its ends */
function stadium(c, x, y, a, r, back = false) {
  const quarter = Math.PI / 2;
  c.moveTo(x - a, y - r);
  if (back) {
    c.arc(x - a, y, r, -quarter, quarter, true);
    c.arc(x + a, y, r, quarter, -quarter, true);
  } else {
    c.arc(x + a, y, r, -quarter, quarter);
    c.arc(x - a, y, r, quarter, 3 * quarter);
  }
  c.closePath();
}
const upright = (c) => { stadium(c, PW / 2, PH / 2, STRAIGHT * PAGE.k, (BEND + BAR) * PAGE.k); stadium(c, PW / 2, PH / 2, STRAIGHT * PAGE.k, (BEND - BAR) * PAGE.k, true); };
/** The right bend of a lying link: the middle of its bar, only the near half (side 1) or the far half (side −1), seen from the side */
const bendOf = (side) => Array.from({ length: 80 }, (_, i) => { const angle = (i / 79) * (Math.PI / 2); return [STRAIGHT + BEND * Math.cos(angle), -side * BEND * Math.sin(angle) * FROM_BELOW]; });
/** One bar as a picture: offset(x, y) → how far the point lies beside its middle, in metres; dim(x) darkens it where the next link covers it */
const bar = (key, tones, shape, offset, dim = () => 1) => art(`chain ${key}`, PW, PH, (c) => form(c, shape, tones[3][1], (q) => q.drawImage(plate(PW, PH, (px, py) => {
  const [x, y] = [px / PAGE.k - PAGE.wide / 2, py / PAGE.k - PAGE.high / 2];
  const [ox, oy] = offset(x, y);
  const value = lightAt(ox / BAR, oy / BAR);
  return value > 0.13 ? mix(0.13, value, dim(x)) : value;
}, tones, { grain: 0.55, step: 4, seed: 7 }), 0, 0)));
const besideUpright = (x, y) => {
  if (Math.abs(x) <= STRAIGHT) return [0, y - (y < 0 ? -BEND : BEND)];
  const [dx, dy] = [x - Math.sign(x) * STRAIGHT, y];
  const long = Math.hypot(dx, dy) || 1;
  return [dx - (dx / long) * BEND, dy - (dy / long) * BEND];
};
const besideLying = (side) => {
  const round = bendOf(side);
  return (x, y) => [[Math.max(0, Math.abs(x) - STRAIGHT), y + side * BEND * FROM_BELOW], ...round.map(([px, py]) => [Math.abs(x) - px, y - py])]
    .reduce((best, one) => (one[0] ** 2 + one[1] ** 2 < best[0] ** 2 + best[1] ** 2 ? one : best)).map((value, axis) => (axis ? value : value * Math.sign(x)));
};
/** All places that the round bar covers on its way */
const lyingShape = (side) => (c) => {
  const { k } = PAGE;
  c.rect(PW / 2 - STRAIGHT * k, PH / 2 - (side * BEND * FROM_BELOW + BAR) * k, 2 * STRAIGHT * k, 2 * BAR * k);
  for (const way of [1, -1]) for (const [x, y] of bendOf(side)) { c.moveTo(PW / 2 + (way * x + BAR) * k, PH / 2 + y * k); c.arc(PW / 2 + way * x * k, PH / 2 + y * k, BAR * k, 0, 2 * Math.PI); }
};
const nearEnd = (deep) => (x) => 1 - deep * s2(lin(13, 24, Math.abs(x)));
const PICTURES = {
  upright: () => bar('upright cyan', TONES.cyan, upright, besideUpright, nearEnd(0.45)),
  gold: () => bar('upright gold', TONES.gold, upright, besideUpright, nearEnd(0.6)),
  near: () => bar('lying near', TONES.cyan, lyingShape(1), besideLying(1)),
  far: () => bar('lying far', TONES.cyan, lyingShape(-1), besideLying(-1), () => 0.4),
};
/** The golden one carries a sign between its bars: YOU. cut = its right end is bitten through */
export const goldLink = (cut) => art(`chain gold with sign ${cut}`, PW, PH, (c) => {
  const [x, y, k] = [PW / 2, PH / 2, PAGE.k];
  form(c, (q) => q.rect(x - 14.6 * k, y - 8 * k, 29.2 * k, 16 * k), P.g2, sh(x + 15 * k, y + 9 * k, x - 6 * k, y - 4 * k, P.g3, 0.95), sh(x - 15 * k, y - 9 * k, x + 2 * k, y + 1 * k, P.g1, 0.9));
  for (const [at, wide] of [[-14.6, 0.7], [13.9, 0.7]]) form(c, (q) => q.rect(x + at * k, y - 8 * k, wide * k, 16 * k), P.g4);
  type(c, 'YOU', x, y + 4.45 * k, { size: 13.4 * k, color: '#2a1550', align: 'center' });
  form(c, (q) => q.rect(x - 14.6 * k, y - 7.2 * k, 29.2 * k, 2.2 * k), null, sh(0, y - 7.2 * k, 0, y - 5 * k, P.g5, 0.7)); // the upper bar throws a shadow on it
  c.drawImage(PICTURES.gold(), 0, 0);
  if (!cut) return;
  c.globalCompositeOperation = 'destination-out';
  form(c, [[x + 22 * k, y - 1.1 * k], [x + 26 * k, y - 0.2 * k], [x + 29 * k, y - 1.6 * k], [x + 34 * k, y - 0.4 * k], [x + 34 * k, y + 1.7 * k], [x + 29.5 * k, y + 0.6 * k], [x + 26 * k, y + 1.9 * k], [x + 22 * k, y + 0.8 * k]], '#000000');
  c.globalCompositeOperation = 'source-over';
});
const shadowOf = (name) => art(`chain shadow ${name}`, PW, PH, (c) => { c.drawImage(PICTURES[name](), 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = '#120d3e'; c.fillRect(0, 0, PW, PH); });

/** A point of a link → a point of the world. link = { m: metres of its middle along the way (they count to the left), high, tilt, flat 0..1 = turned round its long axis } */
const pointOf = ({ m, high, tilt = 0, flat = 1 }, way) => {
  const [ct, st] = [Math.cos(tilt), Math.sin(tilt)];
  return (u, v) => {
    const [x, z] = way(m - (u * ct - v * flat * st));
    return [x, high + u * st + v * flat * ct, z];
  };
};
/** Hangs a picture of a link into the world, in so many tiles that its edges stay smooth. moved = where a point of the screen goes from there, for a link that has left the chain */
export function hang(ctx, see, picture, link, way, moved = (point) => point) {
  const point = pointOf(link, way);
  const k = see(point(0, 0))[2];
  inTiles(ctx, picture, (p, q) => moved(see(point((p - 0.5) * PAGE.wide, (0.5 - q) * PAGE.high))), Math.round(clamp(2 * k, 6, 30)), k > 5 ? 4 : 2, 2);
}
/** The same picture as a shadow on the ground. sun = [dx, dz] for every metre of height */
function throwShadow(ctx, see, name, link, way, [dx, dz]) {
  const point = pointOf(link, way);
  inTiles(ctx, shadowOf(name), (p, q) => { const [x, y, z] = point((p - 0.5) * PAGE.wide, (0.5 - q) * PAGE.high); return see([x + dx * y, 0, z + dz * y]); }, 8, 2, 2);
}

/**
 * The tube of a plane becomes a link. q 0..1: first a skin of cyan (or gold) runs over it, then it splits along its middle and opens. fresh = there was no plane, the link pushes itself out of the one before.
 */
export function openingLink(ctx, see, link, way, q, { gold = false, lying = false, fresh = false } = {}) {
  const grown = s2(lin(0, 0.36, q));
  const open = s2(lin(0.4, 1, q));
  const [long, bar1] = [mix(20.5, STRAIGHT + BEND + BAR, open), mix(3.2, BAR, open)];
  const bend = (lying ? BEND * FROM_BELOW : BEND) * open;
  const [left, right] = fresh ? [mix(long - 2 * bar1, -long, grown), long] : [-long, mix(-long + 2 * bar1, long, grown)];
  const point = pointOf(link, way);
  const outer = Math.min(bend + bar1, (right - left) / 2);
  const line = (r, back) => {
    const [x0, x1] = [left + (outer - r) + r, right - (outer - r) - r];
    const round = Array.from({ length: 40 }, (_, i) => { const angle = -Math.PI / 2 + (i / 40) * 2 * Math.PI; const side = i < 20 ? 1 : -1; return [(side > 0 ? x1 : x0) + r * Math.cos(angle) * 1, r * Math.sin(angle)]; });
    const list = round.map(([u, v]) => see(point(u, -v)));
    return back ? list.reverse() : list;
  };
  const tones = gold ? TONES.gold : TONES.cyan;
  const [, ty] = see(point(0, bend + bar1));
  const [, by] = see(point(0, -bend - bar1));
  form(ctx, (c) => { trace(c, line(outer)); if (bend - bar1 > 0.4) trace(c, line(bend - bar1, true)); }, tones[4][1],
    sh(0, by, 0, mix(by, ty, 0.5), tones[2][1], 0.9), sh(0, ty, 0, mix(ty, by, 0.36), tones[6][1], 0.85), sh(0, by + 1, 0, mix(by, ty, 0.12), tones[0][1], 0.8));
  if (open < 0.8) return;
  ctx.save(); // the same outline, now with the real light on it
  ctx.globalAlpha *= s2(lin(0.8, 1, open));
  if (lying) { hang(ctx, see, PICTURES.far(), link, way); hang(ctx, see, PICTURES.near(), link, way); } else hang(ctx, see, gold ? goldLink(false) : PICTURES.upright(), link, way);
  ctx.restore();
}

/**
 * All links at once: the far bars of the lying ones, then the upright ones, then the near bars. links = [{ m, high, tilt, flat, lying, gold, cut, disc(ctx, x, y, r) }], the farthest first
 */
export function chain(ctx, see, links, way) {
  for (const link of links) if (link.lying) hang(ctx, see, PICTURES.far(), link, way);
  for (const link of links) {
    if (link.lying) continue;
    if (link.disc) { const [x, , z] = pointOf(link, way)(0, 0); const [sx, sy, k] = see([x, link.high, z]); link.disc(ctx, sx, sy, 7.3 * k * link.flat); }
    hang(ctx, see, link.gold ? goldLink(Boolean(link.cut)) : PICTURES.upright(), link, way);
  }
  for (const link of links) if (link.lying) hang(ctx, see, PICTURES.near(), link, way);
}
export function chainShadow(ctx, see, links, way, sun) {
  for (const link of links) for (const name of link.lying ? ['near', 'far'] : ['upright']) throwShadow(ctx, see, name, link, way, sun);
}
