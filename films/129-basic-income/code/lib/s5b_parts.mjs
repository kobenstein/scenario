// Shared tools of station F (5.17 to 5.59): the night with the green of shower door glass, a thing that becomes another thing, sheets of paper, a telephone.
import { art, clamp, form, halo, H, lin, mix, orb, P, plate, q4, rgba, s2, sh, type, W } from '../../../../bausatz/index.mjs';
import { placed } from './signs.mjs';
import { moved } from './s2_ways.mjs';
import { pool, rect } from './s4_parts.mjs';

/** The night of this part: ink to the green light that falls through ribbed glass */
export const SEA = { ink: '#060c1c', deep: '#0b1d36', teal: '#14405a', glass: '#2b7c84', mint: '#8fd6c2', foam: '#d8fff0' };
export const SEA_STOPS = [[0, SEA.ink], [0.32, SEA.deep], [0.62, SEA.teal], [0.85, SEA.glass], [1, SEA.mint]];
export const PRINT = '#2a2146';
export const OAK = ['#7a5236', '#e0b070', '#35202a'];

/** A room or sky with pools of light: pools = [[x, y, reach, flat, strength], …]. Painted once, den = pixels per unit */
export const night = (key, w, h, pools, { stops = SEA_STOPS, low = 0.05, grain = 0.26, seed = 1, den = 1 } = {}) => art(`129f ${key}`, w, h, (c) => {
  const lights = pools.map(([x, y, reach, flat = 1, strength = 0.5]) => { const near = pool(x * den, y * den, reach * den, flat); return (px, py) => strength * near(px, py); });
  c.scale(1 / den, 1 / den);
  c.drawImage(plate(w * den, h * den, (x, y) => lights.reduce((sum, light) => sum + light(x, y), low), stops, { grain, seed }), 0, 0);
}, den);

const boxOf = (points) => { const [xs, ys] = [0, 1].map((axis) => points.map((point) => point[axis])); return { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2, w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) }; };
/**
 * A thing of the old picture becomes a thing of the new one, at the same place and of the same size all the way: both pictures travel along with it.
 * from, to = fn(t, s) → outline of the thing in the old and in the new picture (to gets the helpers of the new shot) · paint(ctx, { x, y, w, h }, share, t) draws it on its way, x, y = its middle
 * tall: true = the pictures follow its height, otherwise its width · fade = share of the way in which the new picture opens
 */
export const becomes = ({ from, to, paint, tall = true, fade = [0.22, 0.96], lead = 0.5, dur = 1.15 }) => (next, s) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const share = q4(u);
    const [a, b] = [boxOf(from(t, s)), boxOf(to(t, next.s))];
    const now = { x: mix(a.x, b.x, share), y: mix(a.y, b.y, share), w: Math.exp(mix(Math.log(a.w), Math.log(b.w), share)), h: Math.exp(mix(Math.log(a.h), Math.log(b.h), share)) };
    const size = (box) => (tall ? now.h / box.h : now.w / box.w);
    moved(ctx, size(a), [a.x, a.y], [now.x, now.y], before);
    const open = q4(lin(...fade, u));
    if (open > 0) { // the new picture unfolds from behind the thing to both sides
      const wide = s2(lin(0, 0.12, open));
      const half = now.w * 0.46 * wide; // from nothing: a strip as wide as the thing would jump in above and below it
      const [left, right] = [mix(now.x - half, -10, open), mix(now.x + half, W + 10, open)];
      ctx.save();
      ctx.beginPath();
      ctx.rect(left, 0, right - left, H);
      ctx.clip();
      moved(ctx, size(b), [b.x, b.y], [now.x, now.y], after);
      ctx.restore();
      for (const [x, dir] of [[left, -1], [right, 1]]) form(ctx, rect(x - 20, 0, 40, H), null, sh(x, 0, x + dir * 20, 0, SEA.ink, 0.6 * (1 - open) * wide));
    }
    ctx.save();
    ctx.globalAlpha *= s2(lin(0, 0.14, u)) * (1 - s2(lin(0.86, 1, u)));
    paint(ctx, now, share, t);
    ctx.restore();
    return undefined;
  },
});

/** A sheet of paper with a light side: x, y = upper left corner */
export function sheet(ctx, x, y, w, h, { base = '#e2d6b8', lit = '#fff8e4', dark = '#8d7f96', shadow = 0.45, off = 14 } = {}) {
  if (shadow) form(ctx, rect(x + off, y + off * 1.2, w, h), rgba(SEA.ink, shadow));
  form(ctx, rect(x, y, w, h), base, sh(x - w * 0.1, y - h * 0.1, x + w * 0.6, y + h * 0.55, lit, 0.75), sh(x + w * 1.1, y + h * 1.1, x + w * 0.5, y + h * 0.5, dark, 0.55));
}
/** Grey lines that stand for small print: count lines from y on, each `step` lower */
export function smallPrint(ctx, x, y, w, count, { step = 26, thick = 5, color = PRINT, a = 0.45, seed = 1 } = {}) {
  ctx.save();
  ctx.fillStyle = rgba(color, a);
  for (let i = 0; i < count; i++) ctx.fillRect(x, y + i * step, w * (0.72 + 0.28 * Math.abs(Math.sin(i * 2.7 + seed))), thick);
  ctx.restore();
}
/** A round shadow under something that stands on the floor */
export const under = (ctx, x, y, w, a = 0.5, flat = 0.13) => form(ctx, (c) => c.ellipse(x, y, w, w * flat, 0, 0, 7), rgba('#040817', a));

/** The body of an old desk telephone from the side, without its receiver: x, y = the middle of its foot, w = width in px */
export const phoneBody = (ctx, x, y, w, { lamp = 0 } = {}) => placed(ctx, x, y, w / 300, 0, (c) => {
  form(c, (q) => { q.moveTo(-150, 0); q.quadraticCurveTo(-146, -40, -104, -92); q.quadraticCurveTo(-90, -124, -60, -126); q.lineTo(60, -126); q.quadraticCurveTo(90, -124, 104, -92); q.quadraticCurveTo(146, -40, 150, 0); q.closePath(); }, '#1d5a62', sh(-170, -140, 20, -40, '#a9e4d2', 0.85), sh(170, 10, 30, -40, '#071a2c', 0.8));
  for (const side of [-1, 1]) form(c, (q) => q.roundRect(side * 70 - 14, -152, 28, 34, 8), '#174652', sh(side * 70 - 18, -154, side * 70 + 8, -130, '#a9e4d2', 0.8));
  form(c, (q) => q.arc(0, -56, 44, 0, 7), P.g3, sh(-50, -106, 10, -40, P.g0, 0.9), sh(56, 0, 10, -50, P.g5, 0.7));
  for (let i = 0; i < 9; i++) { const a = -2.4 + i * 0.56; form(c, (q) => q.arc(30 * Math.cos(a), -56 + 30 * Math.sin(a), 6, 0, 7), '#3a2030'); }
  form(c, (q) => q.arc(0, -56, 13, 0, 7), P.cream);
  if (lamp > 0) { halo(c, 104, -30, 90, P.amber, lamp); form(c, (q) => q.arc(104, -30, 8, 0, 7), P.g0); }
});
/** Its receiver: x, y = its middle, long = length in px, rot 0 = lying level with the cups down */
export const receiver = (ctx, x, y, long, rot = 0) => placed(ctx, x, y, long / 220, rot, (c) => {
  form(c, (q) => { q.moveTo(-110, 34); q.quadraticCurveTo(-116, -22, -70, -28); q.quadraticCurveTo(0, -44, 70, -28); q.quadraticCurveTo(116, -22, 110, 34); q.lineTo(56, 34); q.quadraticCurveTo(58, 4, 36, 0); q.quadraticCurveTo(0, -8, -36, 0); q.quadraticCurveTo(-58, 4, -56, 34); q.closePath(); }, '#1d5a62', sh(-10, -50, 0, 4, '#b9f2e0', 0.9), sh(0, 44, 0, 8, '#071a2c', 0.7));
  for (const side of [-1, 1]) form(c, (q) => q.roundRect(side * 83 - 32, 28, 64, 14, 6), '#0f3444');
});
/** A coiled cord between two points that hangs through by `sag` px */
export function cord(ctx, [x0, y0], [x1, y1], sag, { turns = 26, size = 9, wide = 5, color = '#3f8f92' } = {}) {
  ctx.save();
  Object.assign(ctx, { strokeStyle: color, lineWidth: wide, lineCap: 'round', lineJoin: 'round' });
  ctx.beginPath();
  for (let i = 0; i <= turns * 10; i++) { const u = i / (turns * 10); const a = u * turns * 2 * Math.PI; const x = mix(x0, x1, u) + size * Math.sin(a); const y = mix(y0, y1, u) + sag * 4 * u * (1 - u) + size * 0.8 * Math.cos(a); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
  ctx.stroke();
  ctx.restore();
}
/** Words that stand on a hanging line between two points: list = [{ w, t }], each letter turned with the line. jump = px they are thrown up by a knock */
export function wordsOnWire(ctx, t, list, [x0, y0], [x1, y1], sag, { size = 110, start = 0, gap = 0.26, color = P.cream, lead = 0.1, widthOf, jump = () => 0 } = {}) {
  let at = start;
  const long = x1 - x0;
  const yAt = (x) => { const u = clamp((x - x0) / long); return mix(y0, y1, u) + sag * 4 * u * (1 - u); };
  for (const [i, { w, t: said }] of list.entries()) {
    const wide = widthOf(ctx, w, { size });
    const x = x0 + at + wide / 2;
    const share = lin(said - lead, said - lead + 0.32, t);
    if (share > 0) {
      const drop = (1 - share) ** 2 * -150;
      const turn = Math.atan2(yAt(x + 20) - yAt(x - 20), 40);
      placed(ctx, x, yAt(x) + drop - jump(i), 1, turn * share + (1 - share) * (i % 2 ? 0.12 : -0.12), (c) => type(c, w, 0, -4, { size, align: 'center', color, a: Math.min(1, share * 3) }));
    }
    at += wide + gap * size;
  }
}
/** One small house front etc. needs lit windows: a pane with warm light */
export const litPane = (ctx, x, y, w, h, on = 1) => { form(ctx, rect(x, y, w, h), '#132646'); if (on > 0) { ctx.save(); ctx.globalAlpha *= on; form(ctx, rect(x, y, w, h), '#d99a4a', orb(x + w / 2, y + h * 0.3, Math.max(w, h) * 0.8, P.g0, 0.8)); ctx.restore(); } };
export const screenBox = [[0, 0], [W, 0], [W, H], [0, H]];
