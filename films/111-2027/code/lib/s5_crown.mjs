// 5.34 and 5.35 · The last storey and what comes on top of it. The crane lets down the cab with the milk glass, it lands with all its weight, its lamp goes on: the new building is the tower of the whole film.
// On the glass lies the shadow of what you will stand at in the ending: a long console, two screens, and a microphone that nobody speaks into yet.
import { clamp, form, glide, H, halo, lin, limb, mix, P, prng, rgba, s2, sh, W, words, xo } from '../../../../bausatz/index.mjs';
import { outline, together } from './eye.mjs';
import { smooth } from './passage.mjs';
import { hours } from './s5_land.mjs';
import { ALL, CAB, STEEL, STOREY, storeysAt } from './s5_newbuilding.mjs';
import { tone } from './s5_steam.mjs';
import { beams } from './s5_steel.mjs';
import { once } from './s5_teile.mjs';
import { rolling } from './signs.mjs';

const TURN = 2 * Math.PI;
export const DECK = ALL * STOREY;
// [metres above its foot, radius]: the same head as on the tower of the whole film
const CONE = [[0, 9.4], [1.2, 10.2], [2.8, 13.6], [4.2, 20.2]];
const ROOF = [[16.4, 27], [17.7, 27.4], [19.2, 26], [21, 17], [22.2, 7], [22.8, 2.6], [25.4, 2]];
const GLASS = { low: 5, high: 16.4, r0: 20.2, r1: 25.4 };
/** The same as a flat shape, for its shadow: [metres above its foot, half width] */
export const PROFILE = [...CONE, [5, 20.4], [16.4, 25.4], ...ROOF];
export const PANE = [GLASS.low, GLASS.high];

/** How far it still hangs over the last floor, in metres */
const heightAt = (t, p) => {
  const { lands } = p;
  const after = Math.max(0, t - lands);
  return glide(t, [[p.stories - 0.08, 52], [p.stories + 0.44, 27], [lands - 0.27, 5.6], [lands - 0.05, 0.6], [lands, 0]]) + 0.42 * Math.exp(-8 * after) * Math.abs(Math.sin(15 * after));
};
/** The lamp behind the glass: it comes on, sinks once and then burns. Slow enough that nobody takes it for a fault */
const lampAt = (t, p) => glide(t - p.lands - 0.06, [[0, 0], [0.12, 0.56], [0.24, 0.34], [0.44, 1]]);

/**
 * The shadow on the glass: origin on the middle of the sill, y up is negative, about 25 px to one step when the cab is large.
 * It is what you and Kyle stand at in S.07: the long console with its two screens, between them the microphone on its bent neck. The knock still swings in the neck
 */
function console5(c, t, p) {
  const dark = '#4a2a72';
  const after = Math.max(0, t - p.lands);
  const swing = Math.exp(-2.1 * after) * Math.sin(9.2 * after);
  form(c, (q) => q.roundRect(-8.7, -1.66, 17.4, 3, 0.4), dark);
  for (const side of [-1, 1]) {
    form(c, (q) => q.rect(side * 6.1 - 0.4, -2.5, 0.8, 1.2), dark);
    form(c, (q) => q.roundRect(side * 6.1 - 2.1, -4.96, 4.2, 2.72, 0.26), dark);
  }
  const head = [-0.16 + 0.62 * swing, -4.72 + 0.12 * swing];
  form(c, limb([[1.36, -1.5], [1.92 + 0.05 * swing, -2.72], [1.6 + 0.26 * swing, -3.9], head], [0.2, 0.17, 0.15, 0.14], 60), dark);
  c.save();
  c.translate(...head);
  c.rotate(-0.42 + 0.13 * swing);
  form(c, (q) => { // the head: between its ribs the light shines through. The slits run the other way round, so they stay open
    q.roundRect(-0.64, -2.02, 1.28, 2.3, 0.64);
    for (const [y, half] of [[-1.56, 0.36], [-1.2, 0.44], [-0.84, 0.44], [-0.48, 0.44]]) { q.moveTo(-half, y); q.lineTo(-half, y + 0.15); q.lineTo(half, y + 0.15); q.lineTo(half, y); q.closePath(); }
  }, dark);
  c.restore();
}

/** Dust that shoots out between the last floor and its foot */
const grains = () => once('dust under the cab', () => { const random = prng(5350); return Array.from({ length: 26 }, (_, i) => ({ side: i % 2 ? 1 : -1, far: 1.5 + 9 * random(), up: 0.3 + 2.2 * random() ** 1.6, r: 0.5 + 0.95 * random(), late: 0.07 * random(), long: 0.55 + 0.5 * random() })); });
function dust(ctx, see, t, p, h) {
  const after = t - p.lands;
  if (after <= 0 || after > 1.3) return;
  for (const { side, far, up, r, late, long } of grains()) {
    const u = (after - late) / long;
    if (u <= 0 || u >= 1) continue;
    const go = 1 - (1 - u) ** 3;
    const [x, y, k] = see([CAB.x + side * (8.2 + far * go), DECK + up * go, CAB.z - 6]);
    halo(ctx, x, y, 1.7 * r * k * (0.5 + 0.9 * go), hours(h, '#a9a4d8', '#ffffff', '#ffdcb4'), 0.62 * (1 - u) ** 1.4 * Math.min(1, 6 * u), { op: 'source-over', grain: 0.7 });
  }
}

/** The glass all round. In daylight the milk is pale. Then the lamp burns behind it, in the colours of the tower of 5.16, and throws the shadow of the console on it */
function milkGlass(ctx, t, p, h, { k, lit, side, at, across, near, pane }) {
  const [cx, cy] = at(11.6, 0);
  const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 27 * k);
  for (const [share, colour] of [[0, '#fffbe8'], [0.16, '#fff0c8'], [0.4, '#ffd096'], [0.68, '#f2a184'], [0.9, '#c4749c'], [1, '#a4609e']]) glow.addColorStop(share, rgba(colour, lit));
  const [, sill] = at(GLASS.low, 0);
  const [, lintel] = at(GLASS.high, 0);
  form(ctx, pane, hours(h, '#5c62c0', '#c3cdf6', '#a294d2'),
    lit < 1 && sh(...across(27 * side, 4 * side, 11), hours(h, '#8f97e0', '#ffffff', '#ffdcb0'), 0.8),
    lit < 1 && sh(...across(-27 * side, -6 * side, 11), hours(h, '#2b3088', '#7f8ad0', '#6a5cae'), 0.8),
    lit > 0 && ((c) => { c.fillStyle = glow; c.fillRect(cx - 40 * k, cy - 30 * k, 80 * k, 60 * k); }),
    lit > 0 && sh(...across(-26 * side, -13 * side, 11), '#7a4a96', 0.75 * lit),
    lit > 0 && sh(...across(26 * side, 19 * side, 11), '#ffd9a8', 0.6 * lit),
    sh(0, lintel - 5.6 * k, 0, lintel - 0.6 * k, '#6a4a9c', 0.7),
    lit > 0 && k > 1.6 && ((c) => {
      const step = 2.1 * k;
      c.save();
      c.globalAlpha *= 0.94 * lit * smooth(1.6, 3.2, k);
      c.translate(cx + 0.6 * k, sill);
      c.scale(step, step);
      console5(c, t, p);
      c.restore();
    }));
  for (let i = -5; i <= 5; i++) { // the bars between the panes
    const [low, high] = [near(i / 5.7, GLASS.low, GLASS.r0), near(i / 5.7, GLASS.high, GLASS.r1)];
    form(ctx, limb([low, high], [0.16 * k, 0.2 * k], 4), tone(hours(h, '#7f88dc', '#e8ecff', '#d8caf0'), '#6a4a9e', lit));
    if (k > 5) form(ctx, limb([low, high].map(([px, py]) => [px - 0.13 * k, py]), [0.05 * k, 0.06 * k], 4), rgba('#fff0c8', 0.65));
  }
}

/** The cab, first on four ropes, then on the last storey */
export function crown(ctx, see, t, p, h) {
  if (t < p.stories - 0.2) return;
  const { x, z } = CAB;
  const { lands } = p;
  const y = DECK + heightAt(t, p);
  const at = (up, away) => { const [px, py, pk] = see([x, y + up, z]); return [px + away * pk, py]; };
  const k = see([x, y + 10, z])[2];
  if (at(-1, 0)[1] < -30 || see.tip > 1.2) return;
  const count = k > 10 ? 72 : 44;
  const ring = ([up, radius]) => Array.from({ length: count }, (_, i) => see([x + radius * Math.cos((i / count) * TURN), y + up, z + radius * Math.sin((i / count) * TURN)]));
  const body = (profile) => { const rings = profile.map(ring); return together(rings.slice(1).map((one, i) => outline([...rings[i], ...one]))); };
  const across = (from, to, up) => [...at(up, from), ...at(up, to)];
  const near = (turn, up, radius) => { const a = Math.PI * (1.5 + turn / 2); return see([x + radius * Math.cos(a), y + up, z + radius * Math.sin(a)]).slice(0, 2); }; // turn −1 … 1: from its left side over the front to the right one
  const lit = lampAt(t, p);
  const side = h.late > 0.5 ? -1 : 1;
  const [warm, dark] = [hours(h, '#8f97e0', '#fff0d0', '#ffcb94'), hours(h, '#1f2577', '#4a55b4', '#242876')];
  const swings = 0.022 * Math.sin(5.2 * (t - p.stories)) * (1 - smooth(p.stories + 0.3, lands - 0.1, t));
  const hook = at(70, 0);
  ctx.save();
  if (swings) { ctx.translate(...hook); ctx.rotate(swings); ctx.translate(-hook[0], -hook[1]); }

  // from below the near edge of a ring lies on top. So everything on the roof stands behind its edge, and the cone covers the back of the glass
  const loose = smooth(lands + 0.02, lands + 0.2, t);
  const away = smooth(lands + 0.34, lands + 0.78, t); // the ropes let go of it
  if (away < 1) {
    ctx.save();
    ctx.translate(0, -52 * k * away);
    const thick = Math.max(0.9, 0.11 * k);
    for (const s of [-20, -7.5, 7.5, 20]) {
      const [from, to] = [at(18.9, s), at(70, 0.02 * s)];
      const slack = loose * (s < 0 ? -1 : 1) * (0.9 + 0.35 * Math.sin(9 * t + s)) * k * (1 - away);
      form(ctx, limb([from, [mix(from[0], to[0], 0.22) + slack, mix(from[1], to[1], 0.22)], [mix(from[0], to[0], 0.6) - 0.4 * slack, mix(from[1], to[1], 0.6)], to], [thick, thick, thick, thick], 30), hours(h, '#7f88dc', '#3f489c', '#33307c'));
      form(ctx, (c) => c.arc(from[0], from[1], 0.42 * k, 0, TURN), P.g3);
    }
    ctx.restore();
  }
  const [low, tip] = [see([x, y + 21, z]), see([x, y + CAB.mast, z])];
  form(ctx, limb([low, tip].map((point) => point.slice(0, 2)), [0.5 * k, 0.15 * k], 6), hours(h, '#8f95ea', '#6a74c8', '#8f86d8'), sh(low[0] + 0.6 * k * side, 0, low[0] - 0.2 * k * side, 0, warm, 0.8));
  for (const [up, wide] of [[27.4, 1.7], [30.2, 1.2]]) form(ctx, limb([at(up, -wide), at(up, wide)], [0.12 * k, 0.12 * k], 2), hours(h, '#8f95ea', '#6a74c8', '#8f86d8'));
  form(ctx, body(ROOF), hours(h, '#5a60c2', '#8d96e4', '#6a62bc'), sh(...across(-27 * side, -3 * side, 18), dark, 0.9), sh(...across(28 * side, 8 * side, 18), warm, 0.9));
  if (k > 8) form(ctx, (c) => { for (let i = -5; i <= 5; i++) for (const line of [limb([near(i / 5.5, 19.2, 26), near(i / 5.5, 21, 17), near(i / 5.5, 22.2, 7)], [0.045 * k, 0.04 * k, 0.02 * k], 10)]) { c.moveTo(...line[0]); for (const point of line) c.lineTo(...point); c.closePath(); } }, rgba(dark, 0.45)); // seams of the roof
  form(ctx, outline([...ring(ROOF[0]), ...ring(ROOF[1])]), hours(h, '#8d93ea', '#c9d0ff', '#a08fdc'), sh(...across(-25 * side, 4 * side, 17), dark, 0.75), sh(...across(27 * side, 14 * side, 17), warm, 0.95));
  const lamp = at(16.4, 0);
  form(ctx, outline(ring([16.4, 26.2])), hours(h, '#2b2a80', '#525cb4', '#37327f'), lit > 0 && ((c) => halo(c, lamp[0], lamp[1], 25 * k, '#ffb06a', 0.9 * lit, { flat: 0.5, grain: 0.5 })), sh(...across(26 * side, 10 * side, 16), warm, 0.35 * h.late));
  milkGlass(ctx, t, p, h, { k, lit, side, at, across, near, pane: outline([...ring([GLASS.low, GLASS.r0]), ...ring([GLASS.high, GLASS.r1])]) });
  if (k > 7) form(ctx, (c) => { // two streaks of the sky in the glass
    for (const [from, wide] of [[0.34, 0.11], [0.53, 0.04]]) { const [a, b, d, e] = [near(side * from, GLASS.high - 0.4, GLASS.r1), near(side * (from + wide), GLASS.high - 0.4, GLASS.r1), near(side * (from + wide - 0.12), GLASS.low + 0.6, GLASS.r0 + 0.3), near(side * (from - 0.12), GLASS.low + 0.6, GLASS.r0 + 0.3)]; c.moveTo(...a); for (const point of [b, d, e]) c.lineTo(...point); c.closePath(); }
  }, null, sh(0, at(GLASS.high, 0)[1], 0, at(GLASS.low - 2, 0)[1], '#fff6df', 0.42));
  form(ctx, outline([...ring([4.2, 20.9]), ...ring([5.4, 21.2])]), hours(h, '#8d93ea', '#d9deff', '#b3a2e2'), sh(...across(-20 * side, 6 * side, 5), dark, 0.65), sh(...across(21 * side, 4 * side, 5), warm, 0.95));
  const [, rim] = at(4.2, 0);
  form(ctx, body(CONE), hours(h, '#3a3f9e', '#6670cc', '#4a46a4'), sh(0, rim - 7 * k, 0, rim + 2.4 * k, dark, 0.7), sh(...across(-20 * side, 2 * side, 3), dark, 0.9), sh(...across(20 * side, 7 * side, 3), warm, 0.85));
  if (k > 8) form(ctx, (c) => { for (let i = -7; i <= 7; i++) { const line = limb([near(i / 7.6, 4.1, 20), near(i / 7.6, 2.8, 13.6), near(i / 7.6, 1.2, 10.2), near(i / 7.6, 0.1, 9.4)], [0.07 * k, 0.05 * k, 0.05 * k, 0.05 * k], 12); c.moveTo(...line[0]); for (const point of line) c.lineTo(...point); c.closePath(); } }, rgba(dark, 0.55)); // ribs of its foot
  if (lit > 0) {
    halo(ctx, ...at(11, 0), 40 * k, '#ffb45e', 0.62 * lit, { flat: 0.3, grain: 0.35 });
    halo(ctx, tip[0], tip[1], Math.max(12, 4.4 * k), P.amber, lit * (0.45 + 0.55 * clamp(Math.sin(t * 3.1) * 2.2 - 0.7)));
    form(ctx, (c) => c.arc(tip[0], tip[1], Math.max(1.6, 0.36 * k), 0, TURN), rgba(P.g0, lit));
  }
  ctx.restore();
  dust(ctx, see, t, p, h);
}

/** The number stands on a line that goes on from the last floor to the left, and climbs with it */
export function storeysCounted(ctx, see, t, p) {
  const on = xo(lin(p.count - 0.1, p.count + 0.32, t));
  const off = smooth(p.end - 0.55, p.end - 0.2, t);
  const drawn = on * (1 - smooth(p.end - 0.3, p.end - 0.02, t));
  if (drawn <= 0.004) return;
  const [right, y] = see([STEEL.left, storeysAt(t, p) * STOREY, 0]);
  if (y > H + 60) return;
  const left = mix(right - 14, 92, drawn);
  form(ctx, (c) => c.rect(left, y - 3, right - 14 - left, 6), P.g1, sh(right, 0, mix(right, left, 0.5), 0, P.g3, 0.7));
  if (off >= 1) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, y - 208, W, 204); // the window of a counter: what goes up disappears just above the number
  ctx.clip();
  ctx.translate(0, 230 * s2(off));
  const rises = xo(lin(p.count - 0.08, p.count + 0.3, t));
  rolling(ctx, storeysAt(t, p), 306, y - 22 + 230 * (1 - rises), { size: 236, color: P.g0, align: 'right' });
  if (t > p.stories - 0.12) words(ctx, t, [{ w: 'STORIES', t: p.stories }], 334, y - 22, { size: 118, color: P.g1 });
  ctx.restore();
}
/** Small bright pieces that swing on the hook of the crane until the cab comes: a bundle of beams for the next floor */
export function lastBeams(ctx, see, t, p, h) {
  const a = smooth(p.goes + 1.1, p.goes + 1.7, t) * (1 - smooth(p.stories - 0.5, p.stories - 0.15, t));
  if (a <= 0) return;
  const n = storeysAt(t, p);
  const lift = 9 + 3 * Math.sin(2.1 * t);
  const [x, y, k] = see([21 + 2.4 * Math.sin(1.3 * t), n * STOREY + lift, 6]);
  if (y < -90 || y > H + 60) return;
  ctx.save();
  ctx.globalAlpha *= a;
  const line = hours(h, '#7f88dc', '#3f489c', '#33307c');
  form(ctx, (c) => { for (const s of [-1, 1]) { c.moveTo(x + s * 2.1 * k, y); c.lineTo(x + 0.06 * k, y - 3.4 * k); c.lineTo(x - 0.06 * k, y - 3.4 * k); c.lineTo(x + s * 2.0 * k, y); c.closePath(); } c.rect(x - 0.06 * k, -80, 0.12 * k, Math.max(0, y - 3.4 * k + 80)); }, line);
  beams(ctx, [0, 0.5, 1].map((row) => [[x - 4.2 * k, y + row * 0.55 * k], [x + 4.2 * k, y + row * 0.55 * k], [x + 4.2 * k, y + (row * 0.55 + 0.34) * k], [x - 4.2 * k, y + (row * 0.55 + 0.34) * k]]), hours(h, '#4a50ae', '#5c68c4', '#4a4298'), sh(x + 4.4 * k, 0, x - 2 * k, 0, hours(h, '#dfe6ff', '#ffe6b8', '#ffc08a'), 0.7));
  ctx.restore();
}
