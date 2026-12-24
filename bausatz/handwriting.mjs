// Handwriting that writes itself: one pen stroke per word, drawn along its own path. Letters in data/handwriting.json, measured in x-heights, y up.
import fs from 'node:fs';
import { clamp, mix, P } from './base.mjs';
import { halo, memo, scaled } from './light.mjs';
import { spline } from './shapes.mjs';

const LETTERS = JSON.parse(fs.readFileSync(new URL('./data/handwriting.json', import.meta.url), 'utf8'));
const SLANT = 0.3;
const WORD_SPACE = 0.78;
const PEN_LIFT = 0.25; // the way of the pen through the air, in x-heights

/**
 * A line of handwriting in x-heights, baseline at y = 0, ready to draw (y down): { strokes: [{ points, travelled, start, end }], length, w }.
 * w = width, start and end = where the stroke lies on the whole way of the pen.
 */
export const script = (text) => memo(`script ${text}`, () => {
  const lines = [];
  let x = 0;
  let word = [];
  let dots = []; // i-dots and t-bars come after the word
  const draw = (points, steps) => {
    const slanted = points.map(([px, py]) => [px + py * SLANT, -py]);
    lines.push(spline(slanted, (slanted.length - 1) * steps));
  };
  const finishWord = () => {
    if (word.length) draw(word, 5);
    dots.forEach((points) => draw(points, 3));
    word = [];
    dots = [];
  };
  for (const character of text.toLowerCase()) {
    const letter = LETTERS[character];
    if (character === ' ') {
      finishWord();
      x += WORD_SPACE;
    } else if (letter) {
      const here = (points) => points.map(([px, py]) => [px + x, py]);
      if (letter.alone) finishWord();
      word.push(...here(letter.stroke).slice(word.length ? 1 : 0));
      dots.push(...(letter.extra ?? []).map(here));
      if (letter.alone) finishWord();
      x += letter.width;
    }
  }
  finishWord();
  let length = 0;
  const strokes = lines.map((points) => {
    const travelled = [0];
    for (let i = 1; i < points.length; i++) travelled.push(travelled[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
    const start = length;
    const end = start + travelled.at(-1);
    length = end + PEN_LIFT;
    return { points, travelled, start, end };
  });
  return { strokes, length, w: x };
});

/** The part of the strokes the pen has drawn between two points of its way, as lines, and where the pen is now */
function written({ strokes }, from, to) {
  const lines = [];
  for (const { points, travelled, start, end } of strokes) {
    if (start >= to) break;
    if (end <= from) continue;
    const first = Math.max(0, travelled.findIndex((way) => way >= from - start));
    let next = first + 1;
    while (next < points.length && travelled[next] <= to - start) next++;
    const line = points.slice(first, next);
    if (next < points.length) {
      const share = clamp((to - start - travelled[next - 1]) / (travelled[next] - travelled[next - 1] || 1));
      line.push([mix(points[next - 1][0], points[next][0], share), mix(points[next - 1][1], points[next][1], share)]);
    }
    lines.push(line);
  }
  return { lines, tip: lines.at(-1)?.at(-1) ?? [0, 0] };
}

const GLOW = [[1.15, 0.045], [0.95, 0.05], [0.76, 0.055], [0.58, 0.06], [0.42, 0.07], [0.28, 0.09]]; // [line width, alpha], wide and faint first
/**
 * scrawl(ctx, text, x, y, xh, options): xh = height of a small letter in px, u = how much is written (0..1), from = leave out the start (0..1).
 * lw = line width in x-heights, glow = soft light around the line, pen = bright tip while writing. Returns the position of the pen.
 */
export function scrawl(ctx, text, x, y, xh, { u = 1, color = P.c1, lw = 0.15, glow = 0, pen = 0, a = 1, from = 0 } = {}) {
  if (u <= 0) return [x, y];
  const line = script(text);
  const { lines, tip } = written(line, line.length * from, line.length * clamp(u));
  scaled(ctx, x, y, xh, (c) => {
    const stroke = (width) => {
      c.lineWidth = width;
      c.beginPath();
      for (const points of lines) points.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py)));
      c.stroke();
    };
    c.globalAlpha *= a;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.strokeStyle = color;
    if (glow > 0) {
      for (const [width, alpha] of GLOW) {
        c.save();
        c.globalCompositeOperation = 'screen';
        c.globalAlpha *= alpha * glow;
        stroke(width);
        c.restore();
      }
    }
    stroke(lw);
  });
  const position = [x + tip[0] * xh, y + tip[1] * xh];
  if (pen > 0 && u < 1) {
    halo(ctx, ...position, xh * 1.6, P.c1, 0.9 * pen * a, { grain: 0.1 });
    ctx.save();
    ctx.globalAlpha *= pen * a;
    ctx.fillStyle = P.c0;
    ctx.beginPath();
    ctx.arc(...position, xh * 0.14, 0, 2 * Math.PI);
    ctx.fill();
    ctx.restore();
  }
  return position;
}
