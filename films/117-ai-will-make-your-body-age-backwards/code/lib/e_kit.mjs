// Station E, what several of its pictures use: ways between pictures, lines and cloth, the suitcase, a plaque with a name.
import { blob, canvas, circlePts, clamp, form, H, lin, memo, mixHex, morph, P, plate, s2, scaled, spline, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { faded, near } from './c_kit.mjs';
import { body, fade, rim } from './signs.mjs';

export { boxPts, carry, faded, ground, HOME, near, on, shot, shrink, through } from './c_kit.mjs';

export const smooth = (points, options) => (c) => blob(c, points, options);
/** The way out of a shot: fn(ctx, u, before, after, t, s) */
export const way = (fn, lead = 0.4, dur = 1.2) => ({ k: 'fn', lead, dur, fn });
/** Old picture out, new one in, while something else carries the eye. Both ends are exact */
export const change = (ctx, u, before, after, from = 0.34, to = 0.6) => {
  if (u < to) before(ctx);
  faded(ctx, s2(lin(from, to, u)), after);
};
/**
 * The new picture does not shimmer through the old one, it comes over the page from one side behind a wide soft edge, so nobody stands there twice.
 * angle = where it runs to: 0 to the right, Math.PI to the left, Math.PI / 2 down, -Math.PI / 2 up · share 0..1 = how far it is · wide = width of the edge as a share of the page
 */
export function sweep(ctx, share, after, { angle = Math.PI, wide = 0.42 } = {}) {
  if (share <= 0) return;
  if (share >= 1) { ctx.save(); ctx.globalAlpha = 1; after(ctx); ctx.restore(); return; }
  const [page, c] = memo('e sweep', () => ({ pair: canvas() })).pair;
  c.reset();
  c.setTransform(ctx.getTransform());
  after(c);
  c.resetTransform(); // the edge runs over the page, however the picture lies on it
  const [dx, dy] = [Math.cos(angle), Math.sin(angle)];
  const long = Math.abs(dx) * (W + 160) + Math.abs(dy) * (H + 160);
  const edge = -0.5 * long + share * (1 + wide) * long; // how far the front of it has come from the middle of the page
  const mask = c.createLinearGradient(W / 2 + dx * (edge - wide * long), H / 2 + dy * (edge - wide * long), W / 2 + dx * edge, H / 2 + dy * edge);
  for (let i = 0; i <= 8; i++) mask.addColorStop(i / 8, `rgba(0,0,0,${1 - s2(i / 8)})`);
  c.globalCompositeOperation = 'destination-in';
  c.fillStyle = mask;
  c.fillRect(0, 0, W, H);
  ctx.save();
  ctx.globalAlpha = 1;
  ctx.resetTransform();
  ctx.drawImage(page, 0, 0);
  ctx.restore();
}
/** Any way from picture to picture, in which the new one sweeps in between from and to (of u) instead of fading in. The way itself has to fade over the same stretch */
export const swept = (fn, from, to, options) => (ctx, u, before, after, t, s) => fn(ctx, u, before, u >= to ? after : (c) => sweep(c, lin(from, to, u), after, options), t, s);
/** A transition with exact ends: middle(ctx, u) is only asked in between */
export const between = (middle) => (ctx, u, before, after, t, s) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  return middle(ctx, u, before, after, t, s);
};
/** How clearly the thing that carries a transition is seen: comes and goes softly at both ends */
export const inAndOut = (u, come = 0.1, leave = 0.86) => s2(lin(0, come, u)) * (1 - s2(lin(leave, 1, u)));

/** The same figure in two poses, softly from the one to the other: the first at 1 − share plus the second at share, so that it never gets transparent */
export function blendOf(ctx, share, first, second) {
  if (share <= 0) return first(ctx);
  if (share >= 1) return second(ctx);
  const [one, other, mixed] = memo('e blend', () => ({ list: [canvas(), canvas(), canvas()] })).list;
  for (const [[, c], draw] of [[one, first], [other, second]]) {
    c.reset();
    c.setTransform(ctx.getTransform());
    draw(c);
  }
  const c = mixed[1];
  c.reset();
  for (const [[page], part] of [[one, 1 - share], [other, share]]) {
    c.globalAlpha = part;
    c.drawImage(page, 0, 0);
    c.globalCompositeOperation = 'lighter';
  }
  ctx.save();
  ctx.resetTransform();
  ctx.drawImage(mixed[0], 0, 0);
  return ctx.restore();
}

/**
 * The one light of a picture: everything drawn so far keeps its colour around (x, y) and sinks into indigo further out. Whatever is drawn after it stands in full light.
 * reach = px at which about a third of the light is left · flat, power as in near() · floor 0..1 = light that is left everywhere · amount 0..1
 */
export function lamplight(ctx, key, x, y, reach, { flat = 1, power = 1.3, floor = 0, amount = 1, dark = '#3f367f', half = '#a88fc6' } = {}) {
  const shade = memo(`e lamp ${key}`, () => plate(W + 240, H + 240, (px, py) => floor + (1 - floor) * near(px - 120, py - 120, x, y, reach, flat, power), [[0, dark], [0.5, half], [0.92, '#ffffff'], [1, '#ffffff']], { grain: 0.34, seed: 7 }));
  ctx.save();
  ctx.globalAlpha *= amount;
  ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(shade, -120, -120);
  ctx.restore();
}

/** One line through points in several strokes: layers = [[width, colour, alpha], …] */
export function lineOf(c, points, layers, { curved = false, cap = 'round' } = {}) {
  c.save();
  c.lineCap = cap;
  c.lineJoin = 'round';
  const alpha = c.globalAlpha;
  for (const [width, colour, strength = 1] of layers) {
    c.globalAlpha = alpha * strength;
    c.lineWidth = width;
    c.strokeStyle = colour;
    c.beginPath();
    if (curved) blob(c, points, { close: false });
    else points.forEach((point) => c.lineTo(point[0], point[1]));
    c.stroke();
  }
  c.restore();
}

// ── cloth: rows of points from its upper to its lower edge, every row from left to right ──
/** The cloth between two states of the same mesh */
export const clothBetween = (from, to, share) => from.map((row, i) => morph(row, to[i], share));
/** A blanket of wool with stripes. tones = [base, lit, dark, stripe], light = [dx, dy] where the light comes from */
export function blanket(ctx, rows, { tones = ['#c9772f', '#ffd48c', '#5a2a3c', '#f3dfb8'], light = [1, 0], stripes = 4, fringe = 1 } = {}) {
  const [base, lit, dark, stripe] = tones;
  const dense = rows.map((row) => spline(row, 16));
  const line = (v) => { // the row at v 0..1
    const place = v * (rows.length - 1);
    const all = dense[0].map((_, k) => spline(dense.map((row) => row[k]), 24)[Math.round((place / (rows.length - 1)) * 24)]);
    return all;
  };
  const [top, low] = [line(0), line(1)];
  const left = spline(rows.map((row) => row[0]), 16);
  const right = spline(rows.map((row) => row.at(-1)), 16);
  const outline = [...top, ...right.slice(1), ...low.toReversed().slice(1), ...left.toReversed().slice(1)];
  const xs = outline.map(([x]) => x);
  const ys = outline.map(([, y]) => y);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const [cx, cy, half] = [(x0 + x1) / 2, (y0 + y1) / 2, Math.max(x1 - x0, y1 - y0) / 2];
  if (fringe > 0) low.forEach(([x, y], k) => lineOf(ctx, [[x, y - 3], [x - light[0] * 2 + 3 * Math.sin(k * 2.1), y + 14 * fringe]], [[4, mixHex(base, dark, 0.3)]]));
  body(ctx, outline, base, (c) => {
    for (let i = 0; i < stripes; i++) {
      const v = (i + 0.7) / (stripes + 0.4);
      lineOf(c, line(v), [[half * 0.1, stripe, 0.85], [half * 0.022, dark, 0.35]]);
    }
  }, fade(cx + light[0] * half * 1.1, cy + light[1] * half * 1.1, cx - light[0] * half * 0.2, cy - light[1] * half * 0.2, lit, 0.55), fade(cx - light[0] * half * 1.15, cy - light[1] * half * 1.15, cx + light[0] * half * 0.1, cy + light[1] * half * 0.1, dark, 0.8), rim(outline, dark, half * 0.06, 0.5));
  return outline;
}

/** Your suitcase from the side, (x, y) = middle of its lower edge, h = its height without the handle. rot = leans, handle 0..1 = how far the long handle is out · lit 0..1, side of the light */
export function suitcase(ctx, x, y, h, { rot = 0, handle = 1, lit = 1, side = 1 } = {}) {
  const step = Math.round(clamp(lit) * 10) / 10;
  scaled(ctx, x, y, h / 100, (c) => {
    if (handle > 0) {
      for (const px of [-13, 13]) form(c, [[px - 1.8, -98], [px + 1.8, -98], [px + 1.8, -100 - 34 * handle], [px - 1.8, -100 - 34 * handle]], mixHex('#3a3a7c', '#d9c8b0', step));
      form(c, (q) => q.roundRect(-17, -106 - 34 * handle, 34, 7, 3.5), mixHex('#1a1c52', '#4a3a5c', step));
    }
    const shell = (q) => q.roundRect(-35, -98, 70, 94, 10);
    body(c, shell, '#2a4fb0', fade(40 * side, -100, -24 * side, -30, mixHex('#4f7be0', '#ffcf9a', step), 0.7), fade(-40 * side, 0, 14 * side, -46, '#121c58', 0.9), rim(shell, mixHex('#5b86e0', '#ffd7a0', step), 3, 0.8, { fall: 1 }));
    for (const px of [-20, -7, 7, 20]) form(c, (q) => q.roundRect(px - 2.6, -90, 5.2, 78, 2.6), '#1b3482', fade(px + 3 * side, 0, px - 3 * side, 0, mixHex('#5b86e0', '#ffc890', step), 0.75));
    for (const px of [-24, 24]) form(c, circlePts(px, -2, 5, 20), '#0d1138');
    form(c, (q) => q.roundRect(-10, -101, 20, 6, 3), '#0f1748');
  }, rot);
}

/** A brass plaque with a name (and a line below it), (x, y) = its middle. come 0..1 = it is there · Returns nothing */
export function plaque(ctx, x, y, name, below = null, { size = 34, come = 1, tone = '#b9812c', ink = '#1b1238' } = {}) {
  if (come <= 0) return;
  const style = { size, font: 'sans', weight: 700, sp: size * 0.16 };
  const small = { size: Math.max(26, size * 0.76), font: 'sans', weight: 600, sp: 3 };
  const wide = Math.max(widthOf(ctx, name, style), below ? widthOf(ctx, below, small) : 0) + size * 1.7;
  const high = size * (below ? 3.05 : 1.95);
  faded(ctx, come, (c) => {
    const plate = (q) => q.roundRect(x - wide / 2, y - high / 2, wide, high, 9);
    form(c, (q) => q.roundRect(x - wide / 2 + 5, y - high / 2 + 9, wide, high, 9), 'rgba(14,10,40,.4)');
    body(c, plate, tone, fade(x - wide / 2, y - high, x + wide * 0.1, y + high / 2, P.g1, 0.85), rim(plate, '#5a3420', 4, 0.8, { fall: 1 }));
    type(c, name, x, below ? y - high * 0.06 : y + size * 0.36, { ...style, align: 'center', color: ink });
    if (below) type(c, below, x, y + high * 0.32, { ...small, align: 'center', color: ink });
  });
}
