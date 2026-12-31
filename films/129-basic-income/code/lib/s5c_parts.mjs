// Shared tools of station G (5.60 to 5.110): the night with growing gold, the warm kitchen, several things that become several others, the garden bench, the old couple, a torch.
import { art, canvas, clamp, form, H, lin, limb, mix, orb, P, personF, plate, q4, rgba, s2, sh, soft, trace, W } from '../../../../bausatz/index.mjs';
import { hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { between, chances, placed, TONE, WHO } from './signs.mjs';
import { moved } from './s2_ways.mjs';
import { pool, rect } from './s4_parts.mjs';

export const INK = '#060a1f';
/** Night to lamp light: outside, on the golden floor, in halls */
const GOLDEN = [[0, INK], [0.28, '#101a44'], [0.55, '#2c3268'], [0.78, '#7d5a5c'], [1, '#e9b265']];
/** The kitchen of the old couple */
export const HEARTH = [[0, '#231528'], [0.3, '#4d2a38'], [0.6, '#96573f'], [0.85, '#d99a56'], [1, '#ffd795']];
export const PRINT = '#2a2146';

/** A room, a sky, a table with pools of light: pools = [[x, y, reach, flat, strength], …] in px of the picture, left = where its left edge lies. Painted once */
export const lit = (key, w, h, pools, { stops = GOLDEN, low = 0.05, grain = 0.26, seed = 1, den = 0.75, left = 0 } = {}) => art(`129g ${key}`, w, h, (c) => {
  const lights = pools.map(([at, y, reach, flat = 1, strength = 0.5]) => { const near = pool((at - left) * den, y * den, reach * den, flat); return (px, py) => strength * near(px, py); });
  c.scale(1 / den, 1 / den);
  c.drawImage(plate(w * den, h * den, (x, y) => lights.reduce((sum, light) => sum + light(x, y), low), stops, { grain, seed }), 0, 0);
}, den);

let layer = null;
/** Draws a picture on a sheet of its own and lets it end softly at a circle round x, y */
export function feathered(ctx, [x, y], r, draw) {
  const { width, height } = ctx.canvas;
  layer ??= canvas(width, height);
  const [picture, c] = layer;
  if (picture.width !== width || picture.height !== height) Object.assign(picture, { width, height });
  c.reset();
  c.setTransform(ctx.getTransform());
  c.save();
  draw(c);
  c.restore();
  c.globalCompositeOperation = 'destination-in';
  const edge = c.createRadialGradient(x, y, 0, x, y, r); // without a transform of its own: the library drops this fill when its origin lies off the screen
  for (const [at, share] of [[0, 1], [0.62, 1], [0.74, 0.86], [0.88, 0.2], [1, 0]]) edge.addColorStop(at, `rgba(0,0,0,${share})`);
  c.fillStyle = edge;
  c.fillRect(0, 0, W, H);
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(picture, 0, 0);
  ctx.restore();
}
const boxOf = (points) => { const [xs, ys] = [0, 1].map((axis) => points.map((point) => point[axis])); return { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2, w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) }; };
/** Corner by corner when both have as many, otherwise round the whole outline */
const onItsWay = (from, to, share) => (from.length === to.length ? from.map(([x, y], i) => [mix(x, to[i][0], share), mix(y, to[i][1], share)]) : between(from, to, share, 60));
/**
 * Things of the old picture turn into things of the new one, each at its own place. Both pictures travel along with them, the new one opens from behind them to all sides.
 * from, to = fn(t, s) → list of outlines, as many here as there · paint(ctx, outline, i, share, t) draws one of them on its way
 * hide = [draw, …]: these draw functions carry .gone = true meanwhile, so they can leave the things out · fit 'h' | 'w' = which side of the group the pictures follow · fade = share of the way in which the new one opens
 */
export const turnInto = ({ from, to, paint, hide = [], fit = 'h', fade = [0.16, 0.9], lead = 0.5, dur = 1.15, ease = q4, most = 9 }) => (next, s) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const share = ease(u);
    const [old, fresh] = [from(t, s), to(t, next.s)];
    const [a, b] = [boxOf(old.flat()), boxOf(fresh.flat())];
    const now = { x: mix(a.x, b.x, share), y: mix(a.y, b.y, share) };
    const grown = clamp(b[fit] / a[fit], 1 / most, most);
    const [sizeA, sizeB] = [grown ** share, grown ** (share - 1)];
    const solid = s2(lin(0.02, 0.16, u)) * (1 - s2(lin(0.84, 0.98, u)));
    const veiled = (draw) => (c) => { hide.forEach((shot) => { shot.gone = solid >= 1; }); draw(c); hide.forEach((shot) => { shot.gone = false; }); };
    moved(ctx, sizeA, [a.x, a.y], [now.x, now.y], veiled(before));
    const begun = lin(...fade, u);
    const open = s2(begun) ** 1.6;
    if (begun > 0) feathered(ctx, [now.x, now.y], mix(0.3 * (mix(a.w, b.w, share) + mix(a.h, b.h, share)) * s2(lin(0, 0.28, begun)), 1.9 * W, open), (c) => moved(c, sizeB, [b.x, b.y], [now.x, now.y], veiled(after)));
    ctx.save();
    ctx.globalAlpha *= solid;
    const way = (points, size, [x, y]) => points.map(([px, py]) => [now.x + (px - x) * size, now.y + (py - y) * size]);
    old.forEach((outline, i) => paint(ctx, onItsWay(way(outline, sizeA, [a.x, a.y]), way(fresh[i], sizeB, [b.x, b.y]), share), i, share, t));
    ctx.restore();
    return undefined;
  },
});
/** The outline of something upright, x, y = its foot in the middle */
export const upright = (x, y, w, h) => rect(x - w / 2, y - h, w, h);

/** A person who goes from one picture into the next: at(t, s), then(t, nextS) → [x, y, h] on the screen, draw(ctx, x, y, h, share, t) */
export const walksOn = ({ at, then, draw, hide, ...rest }) => turnInto({
  from: (t, s) => { const [x, y, h] = at(t, s); return [upright(x, y, h * 0.3, h)]; },
  to: (t, s) => { const [x, y, h] = then(t, s); return [upright(x, y, h * 0.3, h)]; },
  paint: (ctx, outline, i, share, t) => { const { x, y, h } = boxOf(outline); draw(ctx, x, y + h / 2, h, share, t); },
  hide, ...rest,
});

// ── the bench and the two who sit on it ──
/** A garden bench from the front. Origin between its feet, 1000 units = height of the people on it, wide = its length. back: false leaves the backrest to be drawn on its own */
const benchArt = (wide) => (c) => {
  c.translate(wide / 2 + 60, 640);
  for (const side of [-1, 1]) {
    const x = side * (wide / 2 - 46);
    form(c, limb([[x + side * 12, -600], [x, -430], [x, -230], [x + side * 14, -4]], [13, 14, 16, 13]), '#26304f', sh(x - 20, 0, x + 6, 0, '#8fa3cc', 0.7));
    form(c, limb([[x, -400], [x + side * 26, -404], [x + side * 34, -330], [x + side * 18, -250]], [11, 12, 12, 10]), '#26304f', sh(x - 20, -420, x + 10, -380, '#8fa3cc', 0.7));
  }
  for (const y of [-600, -520, -440, -360]) form(c, rect(-wide / 2, y, wide, 52), '#8a5a3c', sh(0, y - 6, 0, y + 28, '#f2bd7e', 0.85), sh(0, y + 60, 0, y + 30, '#3f2436', 0.7));
};
const seatArt = (wide) => (c) => {
  c.translate(wide / 2 + 60, 640);
  form(c, rect(-wide / 2 - 14, -278, wide + 28, 24), '#a56f45', sh(0, -284, 0, -262, '#ffd596', 0.95));
  form(c, rect(-wide / 2 - 14, -254, wide + 28, 34), '#744a36', sh(0, -210, 0, -240, '#2b1a32', 0.8));
};
/** x, y = middle of its feet, h = height of somebody who would stand beside it, wide = length in thousandths of h. sitters(ctx) are drawn between backrest and seat edge */
export function gardenBench(ctx, x, y, h, { wide = 1000, sitters = null, den = 1 } = {}) {
  const k = h / 1000;
  const [w, tall] = [wide + 120, 700];
  const put = (key, draw) => ctx.drawImage(art(`129g bench ${key} ${wide} ${den}`, w, tall, draw, den), x - (w / 2) * k, y - 640 * k, w * k, tall * k);
  put('back', benchArt(wide));
  put('seat', seatArt(wide));
  sitters?.(ctx);
}
/** Her handbag, x, y = middle of its foot, w = width in px */
export const handbag = (ctx, x, y, w, { base = '#3c3458', lit: light = '#d9b9d0', rot = 0 } = {}) => placed(ctx, x, y, w / 200, rot, (c) => {
  Object.assign(c, { strokeStyle: base, lineWidth: 13, lineCap: 'round' });
  c.beginPath(); c.moveTo(-50, -112); c.bezierCurveTo(-46, -196, 46, -196, 50, -112); c.stroke();
  form(c, [[-78, -122], [78, -122], [100, -8], [92, 0], [-92, 0], [-100, -8]], base, sh(-110, -130, 20, -30, light, 0.75), sh(120, 10, 30, -40, INK, 0.7));
  form(c, [[-80, -124], [80, -124], [84, -96], [-84, -96]], base, sh(0, -130, 0, -96, light, 0.8));
  form(c, (q) => q.arc(0, -98, 13, 0, 7), P.g3, orb(-4, -102, 12, P.g0, 1));
});
/** The old couple, sitting side by side and facing us: x, y = between their feet, h = height of a standing person. her, him = further options of personF */
export function couple(ctx, x, y, h, { t = 0, gap = 0.31, her = {}, him = {}, bag = true, l = 0.9, r = 0.5, shade = 0.55 } = {}) {
  const look = 0.12 * Math.sin(t * 0.7);
  personF(ctx, x + (gap / 2) * h, y, h, { t: t + 2, ...WHO.grandpa, sit: 1, turn: -0.18 + look, nod: -0.05, l, r, shade, ...him });
  personF(ctx, x - (gap / 2) * h, y, h * 0.95, { t, ...WHO.grandma, sit: 1, turn: 0.18 + look, nod: -0.05, l, r, shade, ...her });
  if (bag) handbag(ctx, x - (gap / 2) * h, y - 0.27 * h, 0.2 * h);
}
/** On the lap of somebody who sits there: outlines for ways in and out */
export const coupleBox = (x, y, h) => upright(x, y, 0.66 * h, 0.82 * h);

/** Only the dashed outline of the two is left. Same place and height as in couple() */
export function outlineOfTwo(ctx, x, y, h, { gap = 0.31, a = 1, t = 0, width = 6, color = P.cream } = {}) {
  for (const side of [-1, 1]) {
    const tall = side < 0 ? 0.95 * h : h;
    const at = (px, py) => [x + side * (gap / 2) * h + px * tall, y + py * tall];
    dashed(ctx, (c) => { const [cx, cy] = at(0, -0.785); c.ellipse(cx, cy, 0.062 * tall, 0.076 * tall, 0, 0, 7); }, { a, t, width, color, dash: [18, 15] });
    dashed(ctx, (c) => { c.moveTo(...at(-0.05, -0.7)); for (const [bx, by, cx, cy, ex, ey] of [[-0.12, -0.69, -0.14, -0.6, -0.15, -0.42], [-0.155, -0.3, -0.14, -0.22, -0.1, -0.2], [-0.095, -0.12, -0.09, -0.06, -0.1, 0.02], [-0.04, 0.03, 0.04, 0.03, 0.1, 0.02], [0.09, -0.06, 0.095, -0.12, 0.1, -0.2], [0.14, -0.22, 0.155, -0.3, 0.15, -0.42], [0.14, -0.6, 0.12, -0.69, 0.05, -0.7]]) c.bezierCurveTo(...at(bx, by), ...at(cx, cy), ...at(ex, ey)); }, { a, t, width, color, dash: [18, 15] });
  }
}

// ── hands and lamps ──
/** The lower end of a pencil. tip at x, y */
const pencil = (ctx, x, y, long, rot, [base, light, dark]) => placed(ctx, x, y, long / 300, rot, (c) => {
  form(c, [[0, 0], [34, -11], [34, 11]], '#e9cfa4', sh(0, -12, 0, 4, '#fff3d6', 0.8));
  form(c, [[0, 0], [12, -4], [12, 4]], dark);
  form(c, rect(34, -11, 236, 22), base, sh(0, -14, 0, 2, light, 0.9), sh(0, 14, 0, 0, dark, 0.8));
  form(c, rect(270, -11, 18, 22), TONE.steel[0], sh(0, -12, 0, 4, TONE.steel[1], 0.9));
  form(c, (q) => q.roundRect(286, -11, 24, 22, 7), '#c9a0b4');
});
/** A hand with a pencil that ticks off, somebody else's than the one with the ballpoint. Like writingHand(): the tip touches x, y, the hand lies to the right below it */
export function pencilHand(ctx, x, y, size, { look, lift = 0, elbow = [2.6, 2.3], colours = ['#2f8a78', '#bff0d8', '#0f3a44'], l = 0.9, r = 0.25, top = 0.3, shade = 0.75 } = {}) {
  const tip = [x, y - 0.1 * size * lift];
  const how = { look, pose: POSE.fine, yaw: 118, pitch: -12, roll: -46, l, r, top, shade };
  const own = handAt(0, 0, size, how);
  const pinch = [(own.index[0] + own.thumb[0]) / 2, (own.index[1] + own.thumb[1]) / 2];
  const lean = -0.62;
  const palm = [tip[0] + 0.36 * size * Math.cos(lean) - pinch[0], tip[1] + 0.36 * size * Math.sin(lean) - pinch[1]];
  const options = { ...how, elbow: [palm[0] + elbow[0] * size, palm[1] + elbow[1] * size] };
  const shadow = soft('129 writing shadow', 500, 420, (c) => form(c, (q) => q.ellipse(250, 210, 190, 130, 0.5, 0, 7), '#1a1030'), 30);
  ctx.save();
  ctx.globalAlpha *= 0.45;
  ctx.drawImage(shadow, palm[0] - 0.28 * size, palm[1] - 0.22 * size + 0.1 * size * lift, 1.05 * size, 0.88 * size);
  ctx.restore();
  hand(ctx, ...palm, size, { ...options, only: 'behind' });
  pencil(ctx, ...tip, 0.98 * size, lean, colours);
  hand(ctx, ...palm, size, { ...options, only: 'before' });
}
/** A torch as `thing` in somebody's hand */
export const torch = (c) => { form(c, (q) => q.roundRect(-16, -34, 34, 76, 9), '#35476e', sh(-18, 0, 4, 0, '#c9dcf0', 0.8)); form(c, (q) => q.roundRect(-26, -62, 54, 32, 8), '#8fa6c4', sh(-28, 0, 4, 0, '#ffffff', 0.8)); };
/** A cone of light from a point to an ellipse round tx, ty: soft at its sides, strongest where it begins. reach = half its width there */
export function cone(ctx, [x, y], [tx, ty], reach, { colour = P.g1, a = 0.6, flat = 1 } = {}) {
  const turn = Math.atan2(ty - y, tx - x);
  const [nx, ny] = [-Math.sin(turn), Math.cos(turn) * flat];
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const [wide, part] of [[1, 0.36], [0.78, 0.32], [0.5, 0.32]]) {
    const light = ctx.createLinearGradient(x, y, tx, ty);
    light.addColorStop(0, rgba(colour, a * part));
    light.addColorStop(1, rgba(colour, a * part * 0.4));
    ctx.fillStyle = light;
    ctx.beginPath();
    trace(ctx, [[x, y], [tx + nx * reach * wide, ty + ny * reach * wide], [tx - nx * reach * wide, ty - ny * reach * wide]]);
    ctx.fill();
  }
  ctx.restore();
}
/** A few stars that drift, on w × h px from x, y */
export function stars(ctx, t, { x = 0, y = 0, w = W, h = H, count = 60, seed = 7, a = 0.6 } = {}) {
  const v = chances(seed, 3 * count);
  for (let i = 0; i < count; i++) form(ctx, (q) => q.arc(x + w * v[i * 3], y + h * v[i * 3 + 1], 1.2 + 2.2 * v[i * 3 + 2], 0, 7), rgba('#dfe6ff', a * (0.6 + 0.4 * Math.sin(t * 1.6 + i))));
}
/** A dashed line that runs: what is missing in this film */
export function dashed(ctx, points, { color = P.cream, width = 6, a = 1, t = 0, close = true, dash = [24, 20] } = {}) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  Object.assign(ctx, { strokeStyle: color, lineWidth: width, lineCap: 'round', lineJoin: 'round', lineDashOffset: -t * 26 });
  ctx.setLineDash(dash);
  ctx.beginPath();
  if (typeof points === 'function') points(ctx); else trace(ctx, points, close);
  ctx.stroke();
  ctx.restore();
}
