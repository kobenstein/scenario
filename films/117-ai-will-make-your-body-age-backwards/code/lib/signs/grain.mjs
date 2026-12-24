// Grain that follows any outline. sh() and orb() of the kit shade straight and round, rim() shades along a curve: shoulders, arms, wax, hills.
// body() is form() of the kit, made for many rims: it paints up to three neighbouring ones in a single pass over the pixels.
import { canvas, clamp, memo, prng, rgb, sh, trace, unit } from '../../../../../bausatz/index.mjs';

const TILE = 256;
/** The same 2 × 2 px stipple as in the kit, as thresholds that repeat without a seam, scaled to the levels 0..255 of a mask */
const thresholds = memo('117 stipple', () => {
  const random = prng(4711);
  const fine = Float32Array.from({ length: TILE * TILE }, random);
  const value = (x, y) => fine[(y % TILE) * TILE + (x % TILE)];
  return fine.map((_, i) => {
    const x = i % TILE;
    const y = Math.floor(i / TILE);
    return 255 * (clamp(((value(x, y) + value(x + 1, y) + value(x, y + 1) + value(x + 1, y + 1)) / 4 - 0.5) * 1.75 + 0.5) * 0.93 + 0.035);
  });
});

// ── scratch pictures, reused for every shape ──
const SIZES = [64, 128, 256, 384, 512, 768, 1024, 1536, 2048, 3072];
const sizeFor = (length) => SIZES.find((size) => size >= length) ?? Math.ceil(length);
const scratch = (kind, width, height) => memo(`117 scratch ${kind} ${sizeFor(width)} ${sizeFor(height)}`, () => canvas(sizeFor(width), sizeFor(height)));

const draw = (ctx, path, open) => {
  if (Array.isArray(path)) trace(ctx, path, !open);
  else path(ctx);
};
/** Box of a path on the canvas, from its corner and control points, as [left, top, right, bottom] in px */
function boxOf(path, { a, b, c, d, e, f }, margin) {
  const box = [Infinity, Infinity, -Infinity, -Infinity];
  const note = (...numbers) => {
    for (let i = 0; i + 1 < numbers.length; i += 2) {
      const x = a * numbers[i] + c * numbers[i + 1] + e;
      const y = b * numbers[i] + d * numbers[i + 1] + f;
      box[0] = Math.min(box[0], x);
      box[1] = Math.min(box[1], y);
      box[2] = Math.max(box[2], x);
      box[3] = Math.max(box[3], y);
    }
  };
  const frame = (x, y, w, h) => note(x, y, x + w, y, x, y + h, x + w, y + h);
  const round = (x, y, rx, ry = rx) => frame(x - Math.max(rx, ry), y - Math.max(rx, ry), 2 * Math.max(rx, ry), 2 * Math.max(rx, ry));
  draw({
    moveTo: note, lineTo: note, bezierCurveTo: note, quadraticCurveTo: note, arcTo: (x1, y1, x2, y2) => note(x1, y1, x2, y2),
    arc: round, ellipse: round, rect: frame, roundRect: frame, closePath() {},
  }, path, true);
  return [box[0] - margin, box[1] - margin, box[2] + margin, box[3] + margin];
}

/** Paints up to three rims over each other, only inside `box` */
function paintRims(ctx, box, rims) {
  const left = Math.max(0, Math.floor(box[0]));
  const top = Math.max(0, Math.floor(box[1]));
  const width = Math.min(ctx.canvas.width, Math.ceil(box[2])) - left;
  const height = Math.min(ctx.canvas.height, Math.ceil(box[3])) - top;
  if (width < 1 || height < 1) return;
  const { a, b, c, d, e, f } = ctx.getTransform();

  // every rim is a stack of ever thinner strokes in its own colour channel: 0 far from the edge … 255 at the edge
  const [mask, mctx] = scratch('mask', width, height);
  mctx.setTransform(1, 0, 0, 1, 0, 0);
  mctx.globalCompositeOperation = 'source-over';
  mctx.fillStyle = '#000';
  mctx.fillRect(0, 0, width, height);
  mctx.globalCompositeOperation = 'lighter';
  mctx.lineCap = 'round';
  mctx.lineJoin = 'round';
  rims.forEach((rim, channel) => {
    const reach = rim.width * Math.hypot(a, b);
    const layers = reach > 24 ? 12 : reach > 8 ? 7 : 4;
    const level = 255 / layers;
    mctx.strokeStyle = `rgb(${[0, 1, 2].map((k) => (k === channel ? level : 0)).join(',')})`;
    mctx.setTransform(a, b, c, d, e - left, f - top);
    mctx.beginPath();
    draw(mctx, rim.path, rim.open);
    for (let layer = 0; layer < layers; layer++) {
      mctx.lineWidth = 2 * rim.width * (1 - layer / layers) ** rim.fall;
      mctx.stroke();
    }
  });

  // levels → dots
  const image = mctx.getImageData(0, 0, width, height);
  const { data } = image;
  const colours = rims.map(({ colour }) => rgb(colour));
  const alphas = rims.map(({ alpha }) => clamp(alpha));
  const shiftX = ((left - Math.round(e)) % TILE + TILE) % TILE; // the dots stick to the thing, not to the screen
  const shiftY = ((top - Math.round(f)) % TILE + TILE) % TILE;
  const count = rims.length;
  for (let y = 0, i = 0; y < height; y++) {
    const row = ((y + shiftY) & (TILE - 1)) * TILE;
    for (let x = 0; x < width; x++, i += 4) {
      if (data[i] + data[i + 1] + data[i + 2] === 0) {
        data[i + 3] = 0;
        continue;
      }
      const threshold = thresholds[row + ((x + shiftX) & (TILE - 1))];
      let red = 0;
      let green = 0;
      let blue = 0;
      let covered = 0;
      for (let k = 0; k < count; k++) {
        const value = data[i + k];
        if (value === 0) continue;
        const dot = 0.5 + (value - threshold) * 0.0196;
        if (dot <= 0) continue;
        const alpha = (dot >= 1 ? 1 : dot) * alphas[k];
        const colour = colours[k];
        const rest = 1 - alpha;
        red = colour[0] * alpha + red * rest;
        green = colour[1] * alpha + green * rest;
        blue = colour[2] * alpha + blue * rest;
        covered = alpha + covered * rest;
      }
      if (covered > 0) {
        data[i] = red / covered;
        data[i + 1] = green / covered;
        data[i + 2] = blue / covered;
      }
      data[i + 3] = 255 * covered;
    }
  }
  const [dots, dctx] = scratch('dots', width, height);
  dctx.putImageData(image, 0, 0);
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(dots, 0, 0, width, height, left, top, width, height);
  ctx.restore();
}

/**
 * A step for form() and body(): light or shadow that hugs an edge and breaks up into stipple towards the inside.
 * path = outline (points or fn(ctx)), or only the stretch of it that catches the light, then open: true.
 * width = how far it reaches in drawing units, alpha, fall > 1 keeps it closer to the edge
 */
export function rim(path, colour, width, alpha = 1, { open = false, fall = 1.5 } = {}) {
  const spec = { path, colour, width, alpha, open, fall };
  const step = (ctx) => {
    if (alpha <= 0.004 || width <= 0) return;
    const transform = ctx.getTransform();
    paintRims(ctx, boxOf(path, transform, width * Math.hypot(transform.a, transform.b) + 2), [spec]);
  };
  step.rim = spec;
  return step;
}

/** form() of the kit for shapes with rims: the same arguments and the same picture, several times faster */
export function body(ctx, path, colour, ...steps) {
  ctx.save();
  ctx.beginPath();
  draw(ctx, path);
  if (colour) {
    ctx.fillStyle = colour;
    ctx.fill();
  }
  ctx.clip();
  const box = boxOf(path, ctx.getTransform(), 2);
  let waiting = [];
  const flush = () => {
    if (waiting.length) paintRims(ctx, box, waiting);
    waiting = [];
  };
  for (const step of steps) {
    if (!step) continue;
    if (step.rim) {
      if (step.rim.alpha > 0.004 && step.rim.width > 0) waiting.push(step.rim);
      if (waiting.length === 3) flush();
    } else {
      flush();
      step(ctx);
    }
  }
  flush();
  ctx.restore();
}

/** sh() of the kit, moved sideways by half a grain tile: its joints then lie beside a figure in the origin, not in the middle of it */
export const fade = (x0, y0, x1, y1, colour, alpha = 1, hardness = 2.2) => (ctx) => {
  const length = Math.hypot(x1 - x0, y1 - y0) || 1;
  const half = (length * unit() * 0.8 <= 192 ? 256 : 512) / unit();
  const dx = (-(y1 - y0) / length) * half;
  const dy = ((x1 - x0) / length) * half;
  sh(x0 + dx, y0 + dy, x1 + dx, y1 + dy, colour, alpha, hardness)(ctx);
};
