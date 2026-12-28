// What the pictures of part 4a (4.01 to 4.24) share: one camera that may stand anywhere, sheets, chalk, people on their knees, shadows on the ground. The things live in one file per place, lib/s4a_*.mjs.
//   const cam = camera({ eye: [0, 1.6, 9], at: [0, 1, 0] });   metres, X right, Y up, Z towards us
//   cam.put([X, Y, Z]) → [x, y, px per metre, depth] · cam.face(ctx, points, colour, ...steps) · cam.sh(A, B, colour, alpha) = light that runs from one place in the room to another
import {
  canvas, clamp, flatLook, form, freeze, limb, memo, mix, personS, prng, scaled, sh, shading, trace, W, H,
} from '../../../../bausatz/index.mjs';
import { arm, box, contact, dim, hull, turnBy } from './s2a_parts.mjs';

export { arm, box, contact, dim, H, hull, turnBy, W };
export { numbers } from './s4a_numbers.mjs';

// ── sheets: a picture that is cut or moved as a whole is painted on one of these first ──
const SHEETS = Array.from({ length: 4 }, () => canvas());
/** Paints draw(ctx) on sheet number i and returns it, ready for drawImage. Valid until the same number is used again */
export function sheet(i, draw) {
  const [picture, ctx] = SHEETS[i];
  ctx.reset();
  draw(ctx);
  return picture;
}
/** A way into the next shot, for out: draw(ctx, u, { before, after, t, s, next }). s belongs to the shot that ends, next to the one that begins */
export const way = (lead, dur, draw) => (next) => ({ k: 'fn', lead, dur, fn: (ctx, u, before, after, t, s) => draw(ctx, u, { before, after, t, s, next: next.s }) });

export const ALL = box(-80, -80, W + 160, H + 160);

// ── the camera ──
const add = (a, b, k = 1) => a.map((v, i) => v + k * b[i]);
const dot = (a, b) => a.reduce((sum, v, i) => sum + v * b[i], 0);
const cross = ([a, b, c], [d, e, f]) => [b * f - c * e, c * d - a * f, a * e - b * d];
const unitOf = (a) => { const long = Math.hypot(...a) || 1; return a.map((v) => v / long); };
export const mid = (a, b, u) => a.map((v, i) => mix(v, b[i], u));

const CLOSEST = 0.14; // metres in front of the lens where surfaces are cut off
/** eye, at = where the lens stands and what it looks at, f = focal length in px, cx, cy = where on the picture `at` lies, roll in radians */
export function camera({ eye, at, f = 1500, cx = W / 2, cy = H / 2, roll = 0 }) {
  const ahead = unitOf(add(at, eye, -1));
  const flat = unitOf(cross(ahead, [0, 1, 0]));
  const over = cross(flat, ahead);
  const [cos, sin] = [Math.cos(roll), Math.sin(roll)];
  const right = flat.map((v, i) => v * cos + over[i] * sin);
  const up = over.map((v, i) => v * cos - flat[i] * sin);
  const seen = (point) => { const way3 = add(point, eye, -1); return [dot(way3, right), dot(way3, up), dot(way3, ahead)]; };
  const onScreen = ([across, high, depth]) => { const k = f / Math.max(CLOSEST, depth); return [cx + across * k, cy - high * k, k, depth]; };
  const put = (point) => onScreen(seen(point));
  /** A flat outline as screen points, cut off in front of the lens */
  const outline = (points) => {
    const all = points.map(seen);
    return all.flatMap((a, i) => {
      const b = all[(i + 1) % all.length];
      const cut = (a[2] > CLOSEST) !== (b[2] > CLOSEST) ? [mid(a, b, (CLOSEST - a[2]) / (b[2] - a[2]))] : [];
      return a[2] > CLOSEST ? [a, ...cut] : cut;
    }).map((p) => onScreen(p).slice(0, 2));
  };
  const face = (ctx, points, colour, ...steps) => {
    const shape = outline(points);
    if (shape.length > 2) form(ctx, shape, colour, ...steps);
  };
  /** Light on a surface: full at A, gone in grain at B, both places in the room */
  const light = (A, B, colour, alpha = 1) => sh(...put(A).slice(0, 2), ...put(B).slice(0, 2), colour, alpha);
  /** A thing that faces us, one unit = one metre, its origin at the point */
  const on = (ctx, point, draw) => {
    const [x, y, k, depth] = put(point);
    if (depth > CLOSEST * 2) scaled(ctx, x, y, k, draw);
  };
  return { put, face, outline, sh: light, on, eye, look: at, ahead, right, up, f, depth: (point) => seen(point)[2], faces: (point, normal) => dot(add(eye, point, -1), normal) > 0 };
}
/** Between two cameras given as { eye, at, f } */
export const between = (a, b, u) => ({ eye: mid(a.eye, b.eye, u), at: mid(a.at, b.at, u), f: Math.exp(mix(Math.log(a.f ?? 1500), Math.log(b.f ?? 1500), u)), cx: mix(a.cx ?? W / 2, b.cx ?? W / 2, u), cy: mix(a.cy ?? H / 2, b.cy ?? H / 2, u), roll: mix(a.roll ?? 0, b.roll ?? 0, u) });

const SIDES = {
  top: [[0, 1, 0], (x0, x1, y0, y1, z0, z1) => [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]],
  bottom: [[0, -1, 0], (x0, x1, y0, y1, z0, z1) => [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]],
  front: [[0, 0, 1], (x0, x1, y0, y1, z0, z1) => [[x0, y1, z1], [x1, y1, z1], [x1, y0, z1], [x0, y0, z1]]],
  back: [[0, 0, -1], (x0, x1, y0, y1, z0) => [[x0, y1, z0], [x1, y1, z0], [x1, y0, z0], [x0, y0, z0]]],
  left: [[-1, 0, 0], (x0, x1, y0, y1, z0, z1) => [[x0, y1, z0], [x0, y1, z1], [x0, y0, z1], [x0, y0, z0]]],
  right: [[1, 0, 0], (x0, x1, y0, y1, z0, z1) => [[x1, y1, z0], [x1, y1, z1], [x1, y0, z1], [x1, y0, z0]]],
};
/** A block in the room, [x0, x1, y0, y1, z0, z1]. paint(name, points) is called for every side that we see */
export function block(cam, size, paint) {
  for (const [name, [normal, points]] of Object.entries(SIDES)) {
    const side = points(...size);
    if (cam.faces(side[0], normal)) paint(name, side);
  }
}

/** A picture laid on a flat piece of the room: its upper left corner at `from`, its width along `across`, its height along `down` (vectors in metres).
 *  from, to = only this part of the picture (shares) · shift = the share of its width that lies at `from`, for a strip of a bent sheet */
export function laid(ctx, cam, picture, from, across, down, { nu = 10, nv = 10, from: [u0, v0] = [0, 0], to: [u1, v1] = [1, 1], shift = 0 } = {}) {
  const place = (u, v) => add(add(from, across, u - shift), down, v);
  const [w, h] = [picture.width, picture.height];
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const [ua, ub, va, vb] = [mix(u0, u1, i / nu), mix(u0, u1, (i + 1) / nu), mix(v0, v1, j / nv), mix(v0, v1, (j + 1) / nv)];
      const [a, b, c, d] = [place(ua, va), place(ub, va), place(ua, vb), place(ub, vb)].map(cam.put);
      if (Math.min(a[3], b[3], c[3], d[3]) < CLOSEST) continue;
      if (Math.max(a[0], b[0], c[0], d[0]) < -90 || Math.min(a[0], b[0], c[0], d[0]) > W + 90 || Math.max(a[1], b[1], c[1], d[1]) < -90 || Math.min(a[1], b[1], c[1], d[1]) > H + 90) continue;
      const [sw, shigh] = [(ub - ua) * w, (vb - va) * h];
      // the mean of both edges, so that the neighbours meet halfway
      const ax = [(b[0] - a[0] + d[0] - c[0]) / 2, (b[1] - a[1] + d[1] - c[1]) / 2];
      const ay = [(c[0] - a[0] + d[0] - b[0]) / 2, (c[1] - a[1] + d[1] - b[1]) / 2];
      const [mx, my] = [(a[0] + b[0] + c[0] + d[0]) / 4, (a[1] + b[1] + c[1] + d[1]) / 4];
      ctx.save();
      ctx.transform(ax[0] / sw, ax[1] / sw, ay[0] / shigh, ay[1] / shigh, mx - (ax[0] + ay[0]) / 2, my - (ax[1] + ay[1]) / 2);
      const [bx, by] = [0.6 * (sw / (Math.hypot(...ax) || 1)), 0.6 * (shigh / (Math.hypot(...ay) || 1))]; // a hair wider than the cell, or the seams show
      const [sx, sy] = [Math.max(0, ua * w - bx), Math.max(0, va * h - by)];
      const [ex, ey] = [Math.min(w, ub * w + bx), Math.min(h, vb * h + by)];
      ctx.drawImage(picture, sx, sy, ex - sx, ey - sy, sx - ua * w, sy - va * h, ex - sx, ey - sy);
      ctx.restore();
    }
  }
}

/** The shadow that something throws on level ground: draw(c) paints it as a flat silhouette, 1000 units high, feet at 0. fall = [x, z] metres of shadow per metre of height */
export function shadowOn(ctx, cam, [X, Y, Z], h, fall, draw, alpha = 0.7) {
  const foot = cam.put([X, Y, Z]);
  const tip = cam.put([X + fall[0] * h, Y, Z + fall[1] * h]);
  if (alpha <= 0 || foot[3] < 0.3 || tip[3] < 0.3) return;
  const long = Math.hypot(...fall) || 1;
  const sign = fall[1] < 0 || (fall[1] === 0 && fall[0] < 0) ? 1 : -1;
  const side = cam.put([X - (fall[1] / long) * 0.2 * sign, Y, Z + (fall[0] / long) * 0.2 * sign]);
  const k = h / 200;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.transform(((side[0] - foot[0]) * k) / 1, ((side[1] - foot[1]) * k) / 1, -(tip[0] - foot[0]) / 1000, -(tip[1] - foot[1]) / 1000, foot[0], foot[1]);
  draw(ctx);
  ctx.restore();
}

// ── chalk ──
const speckle = () => memo('4a speckle', () => {
  const random = prng(901);
  const side = 512;
  const raw = Float32Array.from({ length: side * side }, () => random());
  const at = (x, y) => raw[((y + side) % side) * side + ((x + side) % side)];
  return { side, value: Float32Array.from({ length: side * side }, (_, i) => { const [x, y] = [i % side, Math.floor(i / side)]; return (2 * at(x, y) + at(x + 1, y) + at(x, y + 1) + at(x - 1, y) + at(x, y - 1)) / 6; }) };
});
/** A drawing in chalk, as a frozen sprite: draw(ctx) paints it solid, then the grain of the ground breaks it up. worn 0..1 = how much of it is gone */
export const chalked = (key, w, h, draw, { worn = 0.35, density = 1 } = {}) => memo(`4a chalk ${key}`, () => {
  const [picture, ctx] = canvas(Math.ceil(w * density), Math.ceil(h * density));
  ctx.scale(density, density);
  draw(ctx);
  const image = ctx.getImageData(0, 0, picture.width, picture.height);
  const { side, value } = speckle();
  for (let y = 0, i = 3; y < picture.height; y++) {
    for (let x = 0; x < picture.width; x++, i += 4) {
      if (!image.data[i]) continue;
      const grain = value[((y >> 1) % side) * side + ((x >> 1) % side)];
      image.data[i] *= clamp((grain - 0.25 - 0.4 * worn) * 7 + 0.55, 0.16, 1);
    }
  }
  const [done, out] = canvas(picture.width, picture.height);
  out.putImageData(image, 0, 0);
  return freeze(done);
});

// ── people ──
/** Somebody on his knees, seen from the side, looking right: the coat stands on the ground, one shin lies behind. Everything else as in personS. h = his height when he stands.
 *  hands = [[x, y], [x, y]] far and near palm in units of the body, feet at 0 (so the ground is y = 0 again), held = drawn into the near hand */
export function kneel(ctx, x, y, h, { look, bow = 0.3, flip = false, hands = null, held = null, rim = 1, lit = 0.8, bends = [1, 1], ...rest }) {
  const DOWN = 268; // units the body has sunk
  const hip = [0, -474 + DOWN];
  const lean = (p) => { const [px, py] = turnBy([p[0] - hip[0], p[1] + DOWN - hip[1]], bow); return [px + hip[0], py + hip[1]]; };
  scaled(ctx, x, y, h / 1000, (c) => {
    const [base, edge, shadow] = look.legs;
    form(c, limb([[40, -44], [-120, -36], [-250, -30]], [50, 42, 30]), base, ...shading(look, sh(0, -90, 0, -40, edge, 0.5), sh(0, 10, 0, -40, shadow, 0.8)));
    form(c, [[-236, -58], [-262, -62], [-300, -20], [-318, 2], [-290, 6], [-250, -4]], look.shoe);
    if (hands?.[0]) arm(c, look, lean([14, -764]), hands[0], { far: true, bend: bends[0], rim, lit });
    c.save();
    c.beginPath();
    c.rect(-900, -1400, 1800, 1402);
    c.clip();
    c.translate(0, DOWN);
    personS(c, 0, 0, 1000, { look, bow, arms: hands ? 'none' : 'down', l: rim < 0 ? 1 : 0.1, r: rim > 0 ? 1 : 0.1, ...rest });
    c.restore();
    if (hands?.[1]) arm(c, look, lean([-10, -762]), hands[1], { bend: bends[1], rim, lit, held });
  }, 0, flip);
}
export const DARK = (colour = '#0c0d24') => flatLook(colour);

/** A closed outline through points in the room, as a path for form() */
export const pathOf = (cam, points) => (c) => trace(c, cam.outline(points));
