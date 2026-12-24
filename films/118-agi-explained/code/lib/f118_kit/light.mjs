// f118 kit · light and shade. Every body is one flat colour, and light and shadow lie on it as coarse stipple that runs straight across the form.
// The grain itself comes from the shared kit (bausatz/light.mjs), so this film looks like every other film of the channel.
import { canvas, clamp, mix, prng, rgb, rgba } from '../../../../../bausatz/base.mjs';
import { freeze, memo, orb, orbIn, sh, unit, withUnit } from '../../../../../bausatz/light.mjs';
import { P, gradR, poly } from './core.mjs';

// ---------- the grain stays 1:1 on the screen, whatever a scene has scaled, turned or squashed ----------
/** How many screen pixels one drawing unit covers here */
const pixelsPerUnit = (ctx) => {
  const { a, b, c, d } = ctx.getTransform();
  return Math.sqrt(Math.abs(a * d - b * c)) || 1;
};
/** Runs a shading step of the shared kit at the scale of this context */
const atScreen = (ctx, step) => withUnit(pixelsPerUnit(ctx) / unit(), () => step(ctx));

// ---------- stipple as a repeating pattern, for strokes and for bands that follow an outline ----------
const SIDE = 256;
export const LV = 14; // steps of density, 0 = a few grains … LV − 1 = almost solid
const stipple256 = (() => { // the grain of the shared kit: mean of 2 × 2 px with more contrast
  const random = prng(4711);
  const fine = Float32Array.from({ length: SIDE * SIDE }, () => random());
  const at = (x, y) => fine[(y % SIDE) * SIDE + (x % SIDE)];
  return Float32Array.from(fine, (_, i) => {
    const x = i % SIDE;
    const y = Math.floor(i / SIDE);
    return clamp(((at(x, y) + at(x + 1, y) + at(x, y + 1) + at(x + 1, y + 1)) / 4 - 0.5) * 1.75 + 0.5);
  });
})();
const wrap = (value) => ((Math.floor(value) % SIDE) + SIDE) % SIDE;
export const noiseAt = (x, y) => stipple256[wrap(y) * SIDE + wrap(x)];

const [, patternMaker] = canvas(8, 8);
/** Colours are rounded a little, so that a colour that changes over time does not make a new pattern on every frame */
const rounded = (colour) => rgb(colour).map((channel) => Math.min(255, Math.round(channel / 6) * 6));
const grainPicture = (red, green, blue, step, levels) => memo(`f118 grain ${red} ${green} ${blue} ${step}/${levels}`, () => {
  const [picture, ctx] = canvas(SIDE, SIDE);
  const image = ctx.createImageData(SIDE, SIDE);
  const density = ((step + 0.6) / levels) * 1.12 - 0.06;
  stipple256.forEach((noise, i) => image.data.set([red, green, blue, 255 * clamp(0.5 + (density - noise) * 2.2)], i * 4));
  ctx.putImageData(image, 0, 0);
  return freeze(picture);
});
const grainPattern = (use, colour, level, levels) => {
  const about = [...rounded(colour), clamp(Math.floor(level), 0, levels - 1), levels];
  return memo(`f118 ${use} ${about}`, () => patternMaker.createPattern(grainPicture(...about), 'repeat'));
};
/** Grain of one density (level 0 … LV − 1) as a fill or stroke style. It is scaled together with the drawing: prefer grainIn() */
export const pat = (colour, level) => grainPattern('pat', colour, level, LV);
/** The same for one context: every dot stays one dot on the screen, however the context is scaled, turned or squashed */
export function grainIn(ctx, colour, level, levels = LV) {
  const pattern = grainPattern('in', colour, level, levels);
  const matrix = ctx.getTransform();
  const { a, b, c, d } = matrix;
  const area = a * d - b * c || 1;
  Object.assign(matrix, { a: d / area, b: -b / area, c: -c / area, d: a / area, e: 0, f: 0 });
  pattern.setTransform(matrix);
  return pattern;
}

// ---------- how far a shape reaches ----------
/** Takes the calls of a path and keeps points of its outline */
function outline(shape) {
  if (shape.pts) return shape.pts;
  const points = [];
  let here = [0, 0];
  const to = (x, y) => points.push(here = [x, y]);
  const curve = (...knots) => {
    const all = [here, ...knots];
    const between = (list, u) => (list.length === 1 ? list[0] : between(list.slice(1).map(([x, y], i) => [mix(list[i][0], x, u), mix(list[i][1], y, u)]), u));
    for (const u of [0.25, 0.5, 0.75, 1]) points.push(between(all, u));
    here = knots.at(-1);
  };
  const oval = (x, y, rx, ry, turn = 0) => {
    for (let i = 0; i < 12; i++) {
      const [px, py] = [rx * Math.cos((i * Math.PI) / 6), ry * Math.sin((i * Math.PI) / 6)];
      to(x + px * Math.cos(turn) - py * Math.sin(turn), y + px * Math.sin(turn) + py * Math.cos(turn));
    }
  };
  const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].forEach((corner) => to(...corner));
  shape({
    moveTo: to, lineTo: to, closePath() {},
    bezierCurveTo: (a, b, c, d, x, y) => curve([a, b], [c, d], [x, y]),
    quadraticCurveTo: (a, b, x, y) => curve([a, b], [x, y]),
    arc: (x, y, r) => oval(x, y, r, r), ellipse: oval, rect: box, roundRect: box,
  });
  return points;
}
/** The shape along the direction (dx, dy): from … to, and the middle of it across that direction */
function reach(shape, dx, dy) {
  let [from, to, low, high] = [Infinity, -Infinity, Infinity, -Infinity];
  for (const [x, y] of outline(shape)) {
    const along = x * dx + y * dy;
    const across = y * dx - x * dy;
    from = Math.min(from, along);
    to = Math.max(to, along);
    low = Math.min(low, across);
    high = Math.max(high, across);
  }
  return { from, to, across: (low + high) / 2 };
}

// ---------- shading ----------
/** A long thin thing (a bar, a frame, a shelf) is shaded along its whole length and not only at the end that points away from the light */
function sideOf(shape, ux, uy) {
  const points = outline(shape);
  const count = points.length || 1;
  const [mx, my] = [0, 1].map((axis) => points.reduce((sum, point) => sum + point[axis], 0) / count);
  let [xx, xy, yy] = [0, 0, 0];
  for (const [x, y] of points) {
    xx += (x - mx) ** 2;
    xy += (x - mx) * (y - my);
    yy += (y - my) ** 2;
  }
  const spread = Math.hypot(xx - yy, 2 * xy);
  const slim = Math.sqrt((xx + yy + spread) / Math.max(1e-6, xx + yy - spread)); // length : width
  const turned = clamp((slim - 3) / 3);
  if (!turned) return [ux, uy, 0];
  const axis = Math.atan2(2 * xy, xx - yy) / 2;
  const facing = Math.sign(-Math.sin(axis) * ux + Math.cos(axis) * uy) || 1;
  const [nx, ny] = [mix(ux, -Math.sin(axis) * facing, turned), mix(uy, Math.cos(axis) * facing, turned)];
  const length = Math.hypot(nx, ny) || 1;
  return [nx / length, ny / length, turned];
}
/** Stipple on the side of a shape that (dx, dy) points to, dense at the edge and gone after `width`. Call it inside clipTo(shape). */
export function crescent(ctx, shape, dx, dy, width, colour, alpha = 1) {
  if (alpha <= 0 || width <= 0.4) return;
  const length = Math.hypot(dx, dy) || 1;
  const [ux, uy, slim] = sideOf(shape, dx / length, dy / length);
  const { from, to, across } = reach(shape, ux, uy);
  if (!Number.isFinite(from)) return;
  const point = (along) => [along * ux - across * uy, along * uy + across * ux];
  // A thin bar keeps one clean half, and below a few pixels it stays flat: dots would only make it look dirty
  const fine = mix(1, clamp(((to - from) * pixelsPerUnit(ctx) - 5) / 12), slim);
  atScreen(ctx, sh(...point(to), ...point(to - Math.min(width, (to - from) * mix(1.15, 0.6, slim))), colour, alpha * fine));
}
/** Direction to the light at (x, y). light = [dx, dy] or a lamp at a place [x, y, 'p'] */
export const lightDir = (light, x, y) => {
  const [lx, ly, kind] = light || [-0.5, -0.85];
  const [dx, dy] = kind === 'p' ? [lx - x, ly - y] : [lx, ly];
  const length = Math.hypot(dx, dy) || 1;
  return [dx / length, dy / length];
};
const middle = (shape) => {
  const points = outline(shape);
  return [0, 1].map((axis) => points.reduce((sum, point) => sum + point[axis], 0) / (points.length || 1));
};
const inside = (ctx, shape, draw) => {
  ctx.save();
  ctx.beginPath();
  shape(ctx);
  ctx.clip();
  draw();
  ctx.restore();
};
/**
 * The workhorse: a flat shape with a dark and a lit side. o: { fill, light, at, lit, litW, litA, shade, shadeW, shadeA, rim, rimW, rimA, inside(ctx) }
 * shadeW and litW = how far shadow and light reach into the form. rim = a narrow lit edge, for bodies in front of a dark ground.
 */
export function solid(ctx, shape, o = {}) {
  ctx.beginPath();
  shape(ctx);
  ctx.fillStyle = o.fill ?? P.indigo2;
  ctx.fill();
  if (!(o.shade || o.lit || o.rim || o.inside)) return;
  const [lx, ly] = lightDir(o.light || [-0.6, -0.8], ...(o.light?.[2] === 'p' ? o.at || middle(shape) : [0, 0]));
  inside(ctx, shape, () => {
    if (o.shade) crescent(ctx, shape, -lx, -ly, (o.shadeW ?? 40) * 1.7, o.shade, o.shadeA ?? 1);
    if (o.lit) crescent(ctx, shape, lx, ly, (o.litW ?? 26) * 1.6, o.lit, o.litA ?? 1);
    if (o.inside) o.inside(ctx);
    if (o.rim) crescent(ctx, shape, lx, ly, 6 + (o.rimW ?? 3) * 4, o.rim, (o.rimA ?? 1) * 0.75);
  });
}
/**
 * A closed outline [x, y, weight] that is shaded along its own normals, for parts that grow out of each other (a finger out of a palm). weight 0 = no shading there.
 * o as in solid, plus line, lineW, lineA = a crease on the dark side. fill: null = only the shading
 */
export function form(ctx, points, o = {}) {
  const count = points.length;
  const shape = poly(points);
  const alpha = ctx.globalAlpha;
  if (o.fill !== null) {
    ctx.beginPath();
    shape(ctx);
    ctx.fillStyle = o.fill;
    ctx.fill();
  }
  const next = (i, by) => points[(i + by + count) % count];
  const area = points.reduce((sum, [x, y], i) => sum + x * next(i, 1)[1] - next(i, 1)[0] * y, 0);
  const normals = points.map((_, i) => {
    const [tx, ty] = [0, 1].map((axis) => next(i, 1)[axis] - next(i, -1)[axis] + next(i, 2)[axis] - next(i, -2)[axis]);
    const length = (Math.hypot(tx, ty) || 1) * Math.sign(area);
    return [ty / length, -tx / length];
  });
  const facing = points.map(([x, y], i) => {
    const [lx, ly] = lightDir(o.light, x, y);
    return normals[i][0] * lx + normals[i][1] * ly;
  });
  const weight = (i) => points[i][2] ?? 1;
  const offset = (width) => {
    points.forEach(([x, y], i) => {
      const w = width(i);
      const at = [x - normals[i][0] * w, y - normals[i][1] * w];
      if (i) ctx.lineTo(...at);
      else ctx.moveTo(...at);
    });
    ctx.closePath();
  };
  const band = (colour, width, strength, amount) => {
    if (!colour || strength <= 0 || width < 0.5) return;
    const steps = width > 30 ? 8 : 6;
    const edge = (step) => (step ? (i) => width * 1.25 * (step / steps) * amount[i] - (1 - amount[i]) * 2 : () => -3);
    ctx.globalAlpha = alpha * strength;
    for (let step = 1; step <= steps; step++) {
      ctx.beginPath();
      offset(edge(step - 1));
      offset(edge(step));
      ctx.fillStyle = grainIn(ctx, colour, (1 - (step - 0.5) / steps) ** 1.25 * LV);
      ctx.fill('evenodd');
    }
    ctx.globalAlpha = alpha;
  };
  const ring = (colour, width, strength) => {
    ctx.globalAlpha = alpha * strength;
    ctx.beginPath();
    offset(() => -3);
    offset(width);
    ctx.fillStyle = colour;
    ctx.fill('evenodd');
    ctx.globalAlpha = alpha;
  };
  inside(ctx, shape, () => {
    band(o.shade, o.shadeW ?? 30, o.shadeA ?? 1, facing.map((f, i) => clamp(0.12 - f * 1.15) * weight(i)));
    band(o.lit, o.litW ?? 18, o.litA ?? 1, facing.map((f, i) => clamp(f * 1.15 - 0.05) * weight(i)));
    if (o.inside) {
      ctx.save();
      o.inside(ctx);
      ctx.restore();
    }
    if (o.line) ring(o.line, (i) => ((o.lineW ?? 2.4) * (0.25 + 0.75 * clamp(0.35 - facing[i])) + 3) * weight(i) - 3, (o.lineA ?? 0.7) * 0.8);
    band(o.rim, 4 + (o.rimW ?? 3) * 3, (o.rimA ?? 0.9) * 0.7, facing.map((f, i) => clamp(f * 1.6 - 0.25) * weight(i)));
  });
  return shape;
}

// ---------- shade and light on a ground ----------
/** soft and grain say how strong a fade is. They come from a time when a fade was mixed from both. */
const strength = ({ soft = 0.6, grain = 0.6, top = 0.8 }) => Math.min(1, (soft + grain) / 0.95) * Math.min(1.1, top / 0.75);
/** Straight fade inside the current clip: dense at (x0, y0) and behind it, gone at (x1, y1) */
export function speck(ctx, x0, y0, x1, y1, colour, alpha = 1, o = {}) {
  atScreen(ctx, sh(x0, y0, x1, y1, colour, Math.min(1, alpha * strength(o))));
}
const RINGS = 28;
/**
 * Round grain at (0, 0): dense at radius r0 and gone at r1. Small ones are a sprite of the shared kit.
 * That sprite has 1024 px at most and would be blown up beyond it: large or squashed ones are put together from rings, so their dots stay fine and round.
 */
function round(ctx, r0, r1, colour, alpha, power, squash = 1) {
  const radius = Math.max(r0, r1);
  if (radius <= 0 || alpha <= 0) return;
  const core = Math.min(r0, r1) / radius;
  if (radius * pixelsPerUnit(ctx) < 560 && squash > 0.7) {
    atScreen(ctx, r0 > r1 ? orbIn(0, 0, radius, colour, alpha, power / Math.max(0.2, 1 - core)) : orb(0, 0, radius, colour, alpha, power - core));
    return;
  }
  ctx.save();
  ctx.globalAlpha *= alpha;
  const edge = (step) => mix(r1, r0, step / RINGS); // from where it is gone to where it is dense
  for (let step = 0; step < RINGS; step++) {
    const level = ((step + 0.5) / RINGS) ** power * RINGS;
    ctx.beginPath();
    ctx.arc(0, 0, edge(step), 0, 7);
    ctx.closePath();
    if (edge(step + 1) > 0) {
      ctx.moveTo(edge(step + 1), 0);
      ctx.arc(0, 0, edge(step + 1), 0, 7);
    }
    ctx.fillStyle = grainIn(ctx, colour, level, RINGS);
    ctx.fill('evenodd');
  }
  if (r0 > r1) { // everything outside
    ctx.beginPath();
    ctx.rect(-4 * radius, -4 * radius, 8 * radius, 8 * radius);
    ctx.moveTo(r0, 0);
    ctx.arc(0, 0, r0, 0, 7);
    ctx.fill('evenodd');
  } else if (r0 > 0) { // the core
    ctx.beginPath();
    ctx.arc(0, 0, r0, 0, 7);
    ctx.fill();
  }
  ctx.restore();
}
/** Round fade: dense at radius r0, gone at r1. r0 > r1 = dense outside, clear in the middle. sy squashes it */
export function speckR(ctx, x, y, r0, r1, colour, alpha = 1, o = {}) {
  ctx.save();
  ctx.translate(x, y);
  if (o.sy) ctx.scale(1, o.sy);
  round(ctx, r0, r1, colour, Math.min(1, alpha * strength(o)), 1.6, o.sy);
  ctx.restore();
}
/** A big disc of light grain. pow = how fast it thins out, top = how dense the middle is */
export function stipple(ctx, x, y, radius, colour, alpha = 1, { pow = 1.6, top = 0.6, sy = 1 } = {}) {
  ctx.save();
  ctx.translate(x, y);
  if (sy !== 1) ctx.scale(1, sy);
  round(ctx, 0, radius, colour, Math.min(1, alpha * top * 1.35), pow, sy);
  ctx.restore();
}
/** A lamp or a lit thing: smooth in the middle, grain towards the edge */
export function glow(ctx, x, y, r, colour, alpha = 1, { core = null, sy = 1, dust = 0, op = 'lighter', hard = 0.25 } = {}) {
  if (alpha <= 0 || r <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = op;
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y);
  if (sy !== 1) ctx.scale(1, sy);
  ctx.fillStyle = gradR(ctx, 0, 0, r, [0, rgba(core || colour, 0.85)], [hard, rgba(colour, 0.42)], [0.6, rgba(colour, 0.1)], [1, rgba(colour, 0)]);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, 7);
  ctx.fill();
  round(ctx, 0, r * 0.92, colour, 0.22 + 0.4 * dust, 1.5, sy);
  ctx.restore();
}
/** Light round an outline: nested strokes of grain */
export function halo(ctx, shape, colour, width, alpha = 1, { n = 8, top = 0.5 } = {}) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineJoin = 'round';
  ctx.globalAlpha *= alpha * 0.36;
  ctx.beginPath();
  shape(ctx);
  for (let step = n; step >= 1; step--) {
    ctx.lineWidth = 2 * width * (step / n) ** 1.7;
    ctx.strokeStyle = grainIn(ctx, colour, (1 - (step - 0.5) / n) * top * LV);
    ctx.stroke();
  }
  ctx.restore();
}
