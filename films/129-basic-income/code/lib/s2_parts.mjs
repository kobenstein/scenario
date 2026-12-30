// Shared tools of chapter 2: the colours of the morning, a camera from obliquely above for flats and streets, words that lie on a floor, chalk.
import { art, clamp, form, H, lin, mix, mixHex, P, rgba, sh, trace, type, W, widthOf, withUnit, xo } from '../../../../bausatz/index.mjs';
import { chances, lay } from './signs.mjs';

/** Morning light through high windows: dove blue where it does not reach, peach where it does */
export const DAY = {
  ink: '#1a2150', deep: '#26316b', shade: '#3b4b8a', dove: '#6d84bd', mist: '#a7b6dc',
  peach: '#f0a97e', glow: '#ffd9ae', white: '#fff1da', rose: '#b9788a', plum: '#4b3a78',
};
export const INK = '#2a2146';
export const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

/** The camera moves over a finished picture: the point `at` of the picture stands at `to` on the screen, `size` times as large. Grain stays fine. */
export const view = (ctx, { size = 1, at = [960, 540], to = at, rot = 0 }, draw) => withUnit(size, () => {
  ctx.save();
  ctx.translate(...to);
  if (rot) ctx.rotate(rot);
  ctx.scale(size, size);
  ctx.translate(-at[0], -at[1]);
  draw(ctx);
  ctx.restore();
});

/** A light patch or anything flat on the floor of a stage: points in metres [x, z] */
export const onFloor = (S, points) => points.map(([x, z]) => S.pt(x, 0, Math.max(z, 0.35 - S.d)));

/** Words that lie on the floor of a stage in true perspective. x = left edge in metres, z = foot of the letters, size = height of a line in metres. share 0..1 = written from left to right, long = the letters are stretched into the depth, for a flat view */
export function floorWords(ctx, S, text, x, z, size, { color = P.cream, font = 'serif', weight = 600, sp = 0, share = 1, a = 1, align = 'left', long = 1 } = {}) {
  if (share <= 0) return;
  const style = { size: 200, font, weight, sp };
  const wide = widthOf(ctx, text, style) + 20;
  const picture = art(`129 floor words ${text} ${color} ${font} ${sp}`, wide, 230, (c) => type(c, text, 6, 172, { ...style, color }), 1);
  const w = (wide / 230) * size;
  const left = align === 'center' ? x - w / 2 : x;
  ctx.save();
  if (share < 1) {
    ctx.beginPath();
    trace(ctx, onFloor(S, [[left, z - 0.2], [left + w * share, z - 0.2], [left + w * share, z + size * long * 1.2], [left, z + size * long * 1.2]]));
    ctx.clip();
  }
  ctx.globalAlpha *= a;
  lay(ctx, S, picture, { x: left + w / 2, z, w, d: size * long, step: 1.5 });
  ctx.restore();
}

/** A chalk line through points on the screen: dusty, a little uneven. share 0..1 = drawn so far. Returns the point where the chalk is now. */
export function chalk(ctx, points, { share = 1, wide = 7, color = '#fff8ea', a = 0.92, seed = 1 } = {}) {
  if (share <= 0) return points[0];
  const lengths = points.slice(1).map(([x, y], i) => Math.hypot(x - points[i][0], y - points[i][1]));
  let rest = lengths.reduce((sum, value) => sum + value, 0) * clamp(share);
  const path = [points[0]];
  for (let i = 0; i < lengths.length && rest > 0; i++) {
    const u = Math.min(1, rest / (lengths[i] || 1));
    path.push([mix(points[i][0], points[i + 1][0], u), mix(points[i][1], points[i + 1][1], u)]);
    rest -= lengths[i];
  }
  const random = chances(seed, 12);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (let pass = 0; pass < 3; pass++) {
    ctx.globalAlpha = ctx.globalAlpha * (pass ? 0.6 : a);
    ctx.lineWidth = wide * (pass ? 0.45 : 1);
    if (pass) ctx.setLineDash([wide * (2 + 5 * random[pass]), wide * (1 + 2 * random[pass + 3])]);
    ctx.save();
    ctx.translate((random[pass] - 0.5) * wide * (pass ? 1.1 : 0), (random[pass + 5] - 0.5) * wide * (pass ? 1.1 : 0));
    ctx.beginPath();
    trace(ctx, path, false);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
  return path.at(-1);
}

/**
 * A camera without vanishing point, obliquely above a floor in metres: x to the right, y towards us, z up.
 * tilt = angle above the ground in radians (π/2 = straight from above), rot = the floor turned, k = px per metre, the floor point `at` stands at `px` on the screen.
 * p(x, y, z) → screen · floor(ctx, z, draw) draws flat on the ground in metres · side(ctx, 'x' | 'y', where, draw) draws on an upright wall: 'y' = a wall along x at y = where, 'x' = a wall along y at x = where; its own axes are along the wall and up (up is negative)
 * box(ctx, [x, y, z], [w, d, h], [top, front, right], …light steps for the top)
 */
export function above({ tilt = 0.8, rot = 0, k = 200, at = [0, 0], px = [960, 540] }) {
  const [cos, sin, flat, up] = [Math.cos(rot), Math.sin(rot), Math.sin(tilt), Math.cos(tilt)];
  const p = (x, y, z = 0) => {
    const [dx, dy] = [x - at[0], y - at[1]];
    return [px[0] + k * (dx * cos - dy * sin), px[1] + k * ((dx * sin + dy * cos) * flat - z * up)];
  };
  const plane = (ctx, [a, b, c, d], origin, draw) => withUnit(k, () => {
    ctx.save();
    ctx.transform(a * k, b * k, c * k, d * k, ...origin);
    draw(ctx);
    ctx.restore();
  });
  const S = {
    k, tilt, rot, up, p,
    floor: (ctx, z, draw) => plane(ctx, [cos, sin * flat, -sin, cos * flat], p(0, 0, z), draw),
    side(ctx, along, where, draw) {
      if (up < 0.02) return;
      if (along === 'y') plane(ctx, [cos, sin * flat, 0, up], p(0, where, 0), draw);
      else plane(ctx, [-sin, cos * flat, 0, up], p(where, 0, 0), draw);
    },
    box(ctx, [x, y, z], [w, d, h], [top, front, right], ...light) {
      const near = [p(x, y + d, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x, y + d, z + h)];
      const beside = [p(x + w, y + d, z), p(x + w, y, z), p(x + w, y, z + h), p(x + w, y + d, z + h)];
      const lid = [p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h)];
      if (up > 0.02) {
        form(ctx, near, front);
        if (sin > 0.01) form(ctx, beside, right);
      }
      form(ctx, lid, top, ...light);
    },
  };
  return S;
}

/** A shadow or a light patch on such a floor: points in metres */
export const flatOn = (S, points, z = 0) => points.map(([x, y]) => S.p(x, y, z));

/** Lettering on a floor in metres. The kit rounds the way of rising words to whole units, so it is written in hundredths: draw(ctx) with x, y = 0 and sizes × 100 */
export const lettered = (ctx, x, y, draw) => { ctx.save(); ctx.translate(x, y); ctx.scale(0.01, 0.01); draw(ctx); ctx.restore(); };

/** A word that rolls into its place from below a line and pushes the old one out: list = [[text, from second], …], drawn at x, y with size */
export function rollText(ctx, t, list, x, y, style) {
  const { size } = style;
  const wide = Math.max(...list.map(([text]) => widthOf(ctx, text, style))) + size;
  const { align = 'left' } = style;
  const left = align === 'center' ? x - wide / 2 : align === 'right' ? x - wide + size / 2 : x - size / 2;
  ctx.save();
  ctx.beginPath();
  ctx.rect(left, y - size * 0.92, wide, size * 1.32);
  ctx.clip();
  list.forEach(([text, from], i) => {
    const come = xo(lin(from, from + 0.45, t));
    const next = list[i + 1] ? xo(lin(list[i + 1][1], list[i + 1][1] + 0.45, t)) : 0;
    if (come <= 0 || next >= 1) return;
    type(ctx, text, x, y + (1 - come - next) * size * 1.25, style);
  });
  ctx.restore();
}

/**
 * Low morning light over a finished picture: what is far from x, y sinks into dusk blue, fully at r. a = how deep.
 * Colours stay rich because the dusk is multiplied, not laid over them.
 */
export function morning(ctx, [x, y, r, a]) {
  const dim = ctx.createRadialGradient(x, y, r * 0.1, x, y, r);
  for (const [at, share] of [[0, 0], [0.25, 0.38], [0.6, 0.85], [1, 1]]) dim.addColorStop(at, mixHex('#fff6ea', '#3e4b94', a * share));
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = dim;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

/** Dark towards the edges of the picture, so the light in the middle leads: colour, how strong */
export const edges = (ctx, a = 0.5, colour = DAY.ink) => {
  form(ctx, rect(-20, -20, 1960, 1120), null, sh(-20, 540, 420, 540, colour, a), sh(1940, 540, 1500, 540, colour, a));
};
export const fade = (colour, a) => rgba(colour, a);
