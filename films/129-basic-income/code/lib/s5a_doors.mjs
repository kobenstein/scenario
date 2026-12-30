// Your company: a hall like a forest of shower doors (5.16), and the way between two of its panes into the next picture.
import { art, form, halo, H, lin, mix, P, plate, q4, rgba, s2, sh, stage, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { chances, showerDoor } from './signs.mjs';
import { pool, rect } from './s4_parts.mjs';
import { NIGHT } from './s5a_search.mjs';

/** The two panes that stay: middle x 380 and 1540, y 470, 420 px wide */
export const PANES = { xs: [380, 1540], y: 470, w: 420 };
const hall = () => art('129e door hall', W, H, (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.07 + 0.55 * pool(960, 430, 430, 1.6)(x, y) + (y > 700 ? 0.22 * pool(960, 860, 220, 3)(x, y) : 0), [[0, NIGHT.ink], [0.3, '#0f2140'], [0.6, '#24596b'], [1, '#8fd6c2']], { grain: 0.26, seed: 516 }), 0, 0);
}, 1);
const DOORS = (() => { const v = chances(517, 80); const list = []; for (let row = 1; row < 8; row++) for (let i = -5; i <= 5; i++) { const x = (i + (row % 2 ? 0.5 : 0)) * 3.1; if (Math.abs(x) < 0.4 && row < 3) continue; list.push({ x: x + 0.3 * (v[(row * 11 + i + 5) % 80] - 0.5), z: row * 2.6, row, squash: 0.08 + 0.34 * v[(row * 7 + i * 3 + 40) % 80] }); } return list.sort((a, b) => b.z - a.z); })();
const letters = ['SHOWER', 'DOORS'];
/** Neon tubes: each letter starts to glow on its own */
const sign = (ctx, t, from, place) => {
  const style = { size: 178, sp: 6 };
  letters.forEach((word, row) => {
    const total = widthOf(ctx, word, style);
    [...word].forEach((letter, i) => {
      const x = place.x - (total * place.k) / 2 + widthOf(ctx, word.slice(0, i), style) * place.k;
      const n = row * 6 + i;
      const start = from + 0.05 * n + 0.05 * ((n * 7) % 3);
      const on = lin(start, start + 0.05, t) * (1 - 0.6 * Math.exp(-7 * Math.max(0, t - start)) * (Math.sin(60 * (t - start)) > 0 ? 1 : 0));
      const y = place.y + row * 168 * place.k;
      if (on > 0) halo(ctx, x + 50 * place.k, y - 60 * place.k, 170 * place.k, '#ffd780', 0.42 * on);
      type(ctx, letter, x, y, { ...style, size: 178 * place.k, color: '#33507a' });
      if (on > 0) type(ctx, letter, x, y, { ...style, size: 178 * place.k, color: P.g0, a: on });
    });
  });
};
export function doorsShot(ctx, t, s) {
  const land = s.b - 0.55;
  const u = s2(lin(s.a - 0.6, land, t));
  const breathe = 1 + 0.004 * Math.sin(t * 1.2) * (1 - lin(land - 0.4, land, t));
  // the camera sinks out of the roof and backs away between the doors until the first two stand at the edges
  const S = stage({ x: mix(2.2, 0, u), h: mix(4.6, 1.62, u), d: mix(3.2, 6.2, u), yh: mix(300, 452, u), f: 1500 });
  ctx.drawImage(hall(), 0, mix(-60, 0, u), W, H + 60);
  form(ctx, [S.pt(-30, 0, 24), S.pt(30, 0, 24), S.pt(30, 0, -3), S.pt(-30, 0, -3)], '#0e1d38', sh(960, S.Y(0, 24), 960, 980, '#3f8d8a', 0.55));
  const lit = s.w('company') - 0.15;
  const on = lin(lit, lit + 0.7, t);
  const [sx] = S.pt(0, 0, 13);
  const k = S.k(13) / 1500 * 13.6;
  const place = { x: sx, y: S.Y(mix(5.35, 5.75, u), 13), k: Math.min(1.02, k) * mix(1.12, 0.84, u) };
  form(ctx, rect(place.x - 420 * place.k, place.y - 176 * place.k, 840 * place.k, 382 * place.k), '#0f1d3c', sh(0, place.y - 190 * place.k, 0, place.y, '#4f7fa8', 0.6));
  for (const side of [-1, 1]) form(ctx, rect(place.x + side * 330 * place.k - 5, -40, 10, place.y - 140 * place.k), '#1b2f58');
  sign(ctx, t, lit, place);
  const DOOR = 1.62; // metres wide
  for (const { x, z, row, squash } of DOORS) {
    const size = S.k(z);
    const [px, py] = S.pt(x, 1.56, z);
    if (px < -300 || px > W + 300) continue;
    const [, foot] = S.pt(x, 0, z);
    form(ctx, [[px - 0.8 * size, foot], [px + 0.8 * size, foot], [px + 0.95 * size, foot + 0.34 * size], [px - 0.95 * size, foot + 0.34 * size]], rgba('#7fd6c4', 0.12 + 0.1 * on)); // its light on the floor
    const glow = Math.max(0, lin(lit + 0.12 * (8 - row), lit + 0.12 * (8 - row) + 0.3, t));
    showerDoor(ctx, px, py, DOOR * size, { squash: squash * (1 - 0.3 * Math.sin(t * 0.8 + row)), glow: 0, den: size > 150 ? 1 : 0.5 });
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha *= 0.1 + 0.25 * glow;
    ctx.fillStyle = row > 4 ? '#2f6f78' : '#1d4a5c';
    const half = DOOR * size * 0.5 * (1 - 0.9 * squash);
    ctx.fillRect(px - half * 0.94, py - 1.45 * size, half * 1.88, 2.9 * size);
    ctx.restore();
  }
  // the two in front
  const near = s2(lin(s.w('makes') - 0.75, land, t));
  PANES.xs.forEach((x, i) => showerDoor(ctx, mix(x + (i ? 900 : -900), x, near), PANES.y, PANES.w * mix(1.5, 1, near) * (near >= 1 ? 1 : breathe), { squash: 0.35 * (1 - near), glow: 0.25 * on, den: 1.5 }));
}
/** The next picture opens between the two panes, they stay where they are */
export const betweenPanes = { k: 'fn', lead: 0.45, dur: 1.15, fn(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  before(ctx);
  const open = q4(lin(0, 0.72, u));
  const half = (PANES.xs[1] - PANES.xs[0]) / 2 - PANES.w / 2;
  ctx.save();
  ctx.beginPath();
  ctx.rect(W / 2 - half * open, 0, 2 * half * open, H);
  ctx.clip();
  after(ctx);
  ctx.restore();
  if (open < 1) for (const side of [-1, 1]) form(ctx, rect(W / 2 + side * half * open - 5, 0, 10, H), rgba('#a9e4d2', 0.8 * (1 - open) * lin(0, 0.15, u)));
  // past the panes the rest follows
  const rest = s2(lin(0.6, 1, u));
  if (rest > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2 - half, H); ctx.rect(W / 2 + half, 0, W / 2 - half, H); ctx.clip(); ctx.globalAlpha *= rest; after(ctx); ctx.restore(); }
  return undefined;
} };
