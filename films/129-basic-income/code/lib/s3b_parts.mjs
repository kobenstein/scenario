// Helpers of station D (3.51 to 3.98): walls in perspective, letters on slanted surfaces, a camera that never rests, things that several pictures share.
import { art, clamp, form, glide, H, lin, mix, orb, P, plate, q4, rgba, s2, sh, type, W } from '../../../../bausatz/index.mjs';
import { dusk, placed } from './signs.mjs';

export const INK = '#2a2146';
export const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
/** The 16:9 rectangle [x, y, w] round the middle of an outline, `more` times as wide as the outline needs */
export const roundIt = (outline, more = 1.05) => {
  const [xs, ys] = [0, 1].map((axis) => outline.map((point) => point[axis]));
  const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const w = Math.max(right - left, ((bottom - top) * W) / H) * more;
  return [(left + right) / 2 - w / 2, (top + bottom) / 2 - (w * H) / W / 2, w];
};

/** The camera of a picture: at(t, s) → { x, y, z }: the point x, y stays where it is while the picture grows by z. view(draw, at) is the picture, seen(outline, at, t, s) where something of it is on the screen */
export const view = (draw, at) => (ctx, t, s) => {
  const { x, y, z, dx = 0, dy = 0 } = at(t, s);
  ctx.save();
  ctx.translate(x * (1 - z) + dx, y * (1 - z) + dy);
  ctx.scale(z, z);
  draw(ctx, t, s);
  ctx.restore();
};
export const seen = (outline, at, t, s) => { const { x, y, z, dx = 0, dy = 0 } = at(t, s); return outline.map(([px, py]) => [x + (px - x) * z + dx, y + (py - y) * z + dy]); };
/** A slow way in that already moves when the picture arrives and still moves when it leaves */
export const drift = (x, y, from, to, bend = 1) => (t, s) => ({ x, y, z: mix(from, to, lin(s.a - 0.8, s.b + 0.8, t) ** bend) });

/** Puts a flat picture on a wall in the world of a stage: from floor point a to floor point b ([X, Z], turned with the stage), y0 = height of its lower, y1 of its upper edge in metres. step = screen px per slice */
export function onWall(ctx, S, picture, a, b, y0, y1, { step = 2 } = {}) {
  const [[ax, az], [bx, bz]] = [S.turn(...a), S.turn(...b)];
  const [dx, dz] = [bx - ax, bz - az];
  const nearest = 0.3 - S.d;
  const clip = (z0, z1) => (z0 < nearest && z1 > nearest ? (nearest - z0) / (z1 - z0) : 0);
  const [v0, v1] = [clip(az, bz), 1 - clip(bz, az)];
  const xAt = (v) => S.X(ax + dx * v, az + dz * v);
  const [left, right] = [Math.max(-60, Math.min(xAt(v0), xAt(v1))), Math.min(W + 60, Math.max(xAt(v0), xAt(v1)))];
  const shareAt = (x) => { const slope = (x - W / 2) / S.f; return (slope * (az + S.d) - (ax - S.x)) / (dx - slope * dz); };
  for (let x = left; x < right; x += step) {
    const [u0, u1] = [shareAt(x), shareAt(Math.min(right, x + step))].map((v) => Math.max(0, Math.min(1, v)));
    const z = az + dz * (u0 + u1) / 2;
    const [top, bottom] = [S.Y(y1, z), S.Y(y0, z)];
    const from = Math.min(u0, u1) * picture.width;
    ctx.drawImage(picture, Math.min(from, picture.width - 1), 0, Math.max(0.6, Math.abs(u1 - u0) * picture.width), picture.height, x, top, Math.min(step, right - x) + 0.5, bottom - top);
  }
}
/** Draws on a slanted surface: o, ax, ay = screen points of its origin and of the ends of its two axes, w and h = how many units they are long */
export function skewed(ctx, o, ax, ay, w, h, draw) {
  ctx.save();
  ctx.transform((ax[0] - o[0]) / w, (ax[1] - o[1]) / w, (ay[0] - o[0]) / h, (ay[1] - o[1]) / h, o[0], o[1]);
  draw(ctx);
  ctx.restore();
}

/** The tick of a ballpoint, share 0..1 = how far it is drawn. size = its width in px */
export function tick(ctx, x, y, size, share, colour = '#2b46a8') {
  if (share <= 0) return;
  const points = [[0, 0.5], [0.34, 0.9], [1, -0.1]].map(([px, py]) => [x + px * size, y + py * size]);
  const first = lin(0, 0.35, share);
  const second = lin(0.35, 1, share);
  ctx.save();
  Object.assign(ctx, { strokeStyle: colour, lineWidth: size * 0.15, lineCap: 'round', lineJoin: 'round' });
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  ctx.lineTo(mix(points[0][0], points[1][0], first), mix(points[0][1], points[1][1], first));
  if (second > 0) ctx.lineTo(mix(points[1][0], points[2][0], second), mix(points[1][1], points[2][1], second));
  ctx.stroke();
  ctx.restore();
}

/** Soft daylight clouds, once per sky. Bumps as [x, y, r] */
export const cloud = (c, bumps, base, lit, shade) => {
  const top = Math.min(...bumps.map(([, y, r]) => y - r));
  const bottom = Math.max(...bumps.map(([, y, r]) => y + r));
  form(c, (q) => bumps.forEach(([x, y, r]) => { q.moveTo(x + r, y); q.arc(x, y, r, 0, 7); }), base, sh(0, top - 10, 0, mix(top, bottom, 0.55), lit, 0.9), sh(0, bottom + 10, 0, mix(top, bottom, 0.5), shade, 0.8));
};

/** A plate of the whole picture with one pool of light: mid = [x, y], reach px, stretch of the pool, stops as in plate() */
export const room = (key, mid, reach, stops, { flat = 1, low = 0.08, high = 0.9, power = 1.8, seed = 1, w = W, h = H } = {}) => art(`129d ${key}`, w, h, (c) => c.drawImage(plate(w, h, (x, y) => low + (high - low) * Math.exp(-((Math.hypot(x - mid[0], (y - mid[1]) / flat) / reach) ** power)), stops, { grain: 0.28, seed }), 0, 0), 1);

/** One picture goes on in the next: both move by dir, `carry` draws the thing that stays. dir = [dx, dy] in pictures the new one comes from */
export const along = ({ dir = [0, 1], lead = 0.6, dur = 1.2, flags = [], carry }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const share = q4(u);
    flags.forEach(([where, name]) => { where[name] = true; });
    for (const [draw, dx, dy] of [[before, -dir[0] * W * share, -dir[1] * H * share], [after, dir[0] * W * (1 - share), dir[1] * H * (1 - share)]]) {
      if (Math.abs(dx) >= W || Math.abs(dy) >= H) continue;
      ctx.save();
      ctx.beginPath();
      ctx.rect(Math.max(0, dx), Math.max(0, dy), W - Math.abs(dx), H - Math.abs(dy));
      ctx.clip();
      ctx.translate(dx, dy);
      draw(ctx);
      ctx.restore();
    }
    flags.forEach(([where, name]) => { where[name] = false; });
    carry(ctx, u, share, t, s);
    return undefined;
  },
});

/** A folding chair from the front, a little from above. Origin between its feet, 100 units high, open 0..1 */
export function foldingChair(c, open, [base, lit, dark]) {
  const wide = 26 * mix(0.35, 1, open);
  const back = mix(4, 16, open);
  c.lineCap = 'round';
  c.lineWidth = 5;
  c.strokeStyle = dark;
  for (const side of [-1, 1]) { c.beginPath(); c.moveTo(side * wide, -52); c.lineTo(side * (wide - 3), -back); c.stroke(); }
  form(c, [[-wide - 3, -52 - back * 0.7], [wide + 3, -52 - back * 0.7], [wide + 6, -46], [-wide - 6, -46]], base, sh(0, -66, 0, -48, lit, 0.9));
  c.strokeStyle = base;
  for (const side of [-1, 1]) { c.beginPath(); c.moveTo(side * (wide + 2), 0); c.lineTo(side * wide, -100); c.stroke(); }
  form(c, (q) => q.roundRect(-wide - 3, -102, 2 * wide + 6, 26, 7), base, sh(-wide, -106, wide * 0.4, -78, lit, 0.95), sh(wide + 10, -70, 0, -84, dark, 0.7));
}
/** A bulb with its light, for strings of lamps */
export const bulb = (c, x, y, r) => form(c, (q) => q.arc(x, y, r, 0, 7), P.g1, orb(x, y, r, P.g0, 1));
export const line = (c, points, colour, width) => { c.strokeStyle = colour; c.lineWidth = width; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); points.forEach(([x, y]) => c.lineTo(x, y)); c.stroke(); };
/** A sign of enamel: x, y = its middle */
export function enamelSign(ctx, x, y, w, h, text, { size = 64, base = '#1f2f7a', lit = '#6f8bdc', color = P.cream, font = 'serif', rot = 0, sp = 0 } = {}) {
  placed(ctx, x, y, 1, rot, (c) => {
    form(c, (q) => q.roundRect(-w / 2 + 8, -h / 2 + 10, w, h, 12), rgba('#070a22', 0.4));
    form(c, (q) => q.roundRect(-w / 2, -h / 2, w, h, 12), base, sh(-w / 2, -h / 2, w * 0.1, h * 0.3, lit, 0.7));
    c.strokeStyle = color;
    c.lineWidth = 4;
    c.beginPath();
    c.roundRect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 6);
    c.stroke();
    type(c, text, 0, size * 0.34, { size, font, align: 'center', color, sp, weight: 700 });
  });
}
export const settle = (from, to, t) => s2(lin(from, to, t));
/**
 * A picture that never rests: the camera moves in by `to` round x, y over the whole picture, and night closes in round it (night 0..1, its middle and reach = pool).
 * The result is the draw function of the shot. its .on(outline) says where something of the picture is on the screen, for ways in and out
 */
export function live(draw, { x = W / 2, y = H / 2, to = 1.06, night = 0, pool = [W / 2, 500, 1250], late = false } = {}) {
  const at = drift(x, y, 1, to);
  const seenBy = view(draw, at);
  const shot = (ctx, t, s) => { seenBy(ctx, t, s); if (night) dusk(ctx, ...pool, night * (late ? lin(s.a, s.a + 1, t) : 1)); };
  shot.on = (outline) => (t, s) => seen(typeof outline === 'function' ? outline(t, s) : outline, at, t, s);
  return shot;
}
/**
 * A camera that travels over a picture: keys(s) → [[second, x, y, zoom], …], x, y = the point of the picture in the middle of the screen. It never shows more than the picture has (edges = [left, top, right, bottom]).
 * The result is the draw function of the shot · .on(outline) as with live() · .through(draw) = another drawing under the same camera · .box(fn → [x, y, w]) = a thing with its foot at x, y. night, pool, late as in live()
 */
export function roam(draw, keys, { night = 0, pool = [W / 2, 500, 1250], late = false, edges = [0, 0, W, H] } = {}) {
  const at = (t, s) => {
    const [x, y, zoom] = glide(t, keys(s).map(([time, kx, ky, z]) => [time, [kx, ky, Math.log(z)]]));
    const z = Math.exp(zoom);
    const inside = (v, low, high, half) => (high - low <= 2 * half ? (low + high) / 2 : clamp(v, low + half, high - half));
    return { x: 0, y: 0, z, dx: W / 2 - inside(x, edges[0], edges[2], W / 2 / z) * z, dy: H / 2 - inside(y, edges[1], edges[3], H / 2 / z) * z };
  };
  const shot = (ctx, t, s) => { view(draw, at)(ctx, t, s); if (night) dusk(ctx, ...pool, night * (late ? lin(s.a, s.a + 1, t) : 1)); };
  shot.on = (outline) => (t, s) => seen(typeof outline === 'function' ? outline(t, s) : outline, at, t, s);
  shot.through = (other) => view(other, at);
  shot.box = (fn) => (t, s) => { const [x, y, w] = fn(t, s); const [[px, py]] = seen([[x, y]], at, t, s); return [px, py, w * at(t, s).z]; };
  return shot;
}
/** Somebody small in a crowd, painted once: they only rock a little. draw(c) paints the person 1000 units high with the feet in the origin. x, y = feet, h = height in px, sway in radians */
export function extra(ctx, key, x, y, h, sway, draw) {
  const den = h > 190 ? 0.6 : 0.3;
  const picture = art(`129d extra ${key} ${den}`, 560, 1080, (c) => { c.translate(280, 1040); draw(c); }, den);
  placed(ctx, x, y, h / 1000, sway, (c) => c.drawImage(picture, -280, -1040, 560, 1080));
}
