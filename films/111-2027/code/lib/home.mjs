// Your small house, seen from outside, and the houses of the others, far away.
import { art, blob, circlePts, form, halo, limb, P, rgba, scaled, sh } from '../../../../bausatz/index.mjs';
import { hoop } from './ring.mjs';

// ── the house from outside, in metres. Origin on the ground under the middle of its front, y upwards negative ──
/** The wide bedroom window, as wide compared with its height as our picture */
export const PANE = { x: 0, y: -3.62, w: 2.2, h: 1.2375 };
const GABLE = [[-3.2, 0.3], [-3.2, -3], [0, -6.2], [3.2, -3], [3.2, 0.3]];

/**
 * Your house in the snow at night, front view, (x, y) = on the ground under its middle, k = px per metre.
 * inside(c) draws what we see through the bedroom window, origin in the middle of the pane, in metres · glow 0..1 = how much light falls out of it · gold 0..1 = light from the ring that lies around it
 */
export function smallHouse(ctx, x, y, k, t, { inside, glow = 1, gold = 0 }) {
  scaled(ctx, x, y, k, (c) => {
    // chimney with its smoke behind the roof
    for (let i = 0; i < 5; i++) {
      const rise = ((t * 0.16 + i / 5) % 1);
      const puff = 0.22 + 0.75 * rise;
      form(c, circlePts(1.95 + 0.9 * rise ** 1.5 + 0.14 * Math.sin(t + i * 2), -6.6 - 3.4 * rise, puff, 28), rgba('#8f97d8', 0.34 * (1 - rise) * Math.min(1, rise * 6)));
    }
    form(c, (q) => q.rect(1.55, -6.6, 0.72, 2.4), '#3b2f6e', sh(1.5, 0, 1.95, 0, '#8d7cc4', 0.8));
    form(c, (q) => blob(q, [[1.45, -6.5, 1], [1.5, -6.78], [1.9, -6.9], [2.32, -6.76], [2.36, -6.5, 1]]), P.cream, sh(2.4, 0, 1.8, 0, '#8ea4e2', 0.8));
    // front
    form(c, GABLE, '#39377c', sh(0, 0.4, 0, -2.4, '#1a1a52', 0.85), sh(3.4, 0, 0.8, 0, '#1a1a52', 0.7), sh(-3.4, -2, -1.6, -2, '#6f74c4', 0.7), gold > 0 && sh(0, 0.4, 0, -1.9, P.g2, 0.75 * gold));
    for (let i = 0; i < 26; i++) form(c, (q) => q.rect(-3.2 + Math.max(0, i * 0.24 - 3), -0.24 * i, 6.4 - 2 * Math.max(0, i * 0.24 - 3), 0.025), rgba('#12123f', 0.6)); // boards
    // the light of the window on the wall
    c.save();
    c.beginPath();
    c.moveTo(...GABLE[0]);
    GABLE.slice(1).forEach((point) => c.lineTo(...point));
    c.closePath();
    c.clip();
    halo(c, PANE.x, PANE.y, 2.5, '#ffb257', 0.75 * glow, { grain: k > 160 ? 0 : 0.35 }); // from close by its grain would be as big as snowflakes
    c.restore();
    // door with a small wreath, and one step
    form(c, (q) => { q.moveTo(-2.5, 0.05); q.lineTo(-2.5, -1.7); q.arc(-1.95, -1.7, 0.55, Math.PI, 2 * Math.PI); q.lineTo(-1.4, 0.05); }, '#8a86cc', sh(-1.35, 0, -2.1, 0, '#4a4596', 0.8));
    form(c, (q) => { q.moveTo(-2.36, 0.05); q.lineTo(-2.36, -1.68); q.arc(-1.95, -1.68, 0.41, Math.PI, 2 * Math.PI); q.lineTo(-1.54, 0.05); }, '#7a2f4e', sh(-1.5, 0, -2.1, 0, '#3a1436', 0.8));
    form(c, hoop(-1.95, -1.42, 0.24, 0.13), '#2e7a5f');
    form(c, (q) => q.arc(-1.66, -0.86, 0.045, 0, 7), P.g2);
    // small round window
    form(c, (q) => q.arc(1.75, -1.25, 0.56, 0, 7), '#8a86cc');
    form(c, (q) => q.arc(1.75, -1.25, 0.45, 0, 7), '#e8a24e', sh(1.75, -0.8, 1.75, -1.7, '#a05a2c', 0.8));
    form(c, (q) => { q.rect(1.72, -1.72, 0.06, 0.94); q.rect(1.28, -1.28, 0.94, 0.06); }, '#8a86cc');
    // bedroom window
    const { w, h } = PANE;
    form(c, (q) => q.rect(PANE.x - w / 2 - 0.13, PANE.y - h / 2 - 0.13, w + 0.26, h + 0.26), '#a9a4e0', sh(PANE.x + w / 2 + 0.2, 0, PANE.x + w / 4, 0, '#5b56a8', 0.8));
    c.save();
    c.beginPath();
    c.rect(PANE.x - w / 2, PANE.y - h / 2, w, h);
    c.clip();
    c.translate(PANE.x, PANE.y);
    inside(c);
    c.restore();
    form(c, (q) => blob(q, [[-w / 2 - 0.24, PANE.y + h / 2 + 0.2, 1], [-w / 2 - 0.2, PANE.y + h / 2 + 0.05], [-0.5, PANE.y + h / 2 + 0.0], [0.4, PANE.y + h / 2 + 0.03], [w / 2 + 0.2, PANE.y + h / 2 + 0.04], [w / 2 + 0.24, PANE.y + h / 2 + 0.2, 1]]), P.cream, sh(0, PANE.y + h / 2 + 0.24, 0, PANE.y + h / 2 + 0.06, '#8ea4e2', 0.8));
    // snow on both slopes of the roof
    const snowy = [[-3.95, -2.25, 1], [-3.98, -2.62], [-2, -4.7], [-0.3, -6.52], [0, -6.66], [0.3, -6.52], [2, -4.72], [3.98, -2.62], [3.95, -2.25, 1], [2, -4.14], [0, -6.12, 1], [-2, -4.14]];
    form(c, (q) => blob(q, snowy, { k: 0.3 }), P.cream, sh(4.1, -2.4, 0.2, -5.4, '#6f83d2', 0.9), sh(-2.4, -3.6, -2.9, -4.1, '#93a5e6', 0.5));
    form(c, limb([[-3.86, -2.2], [0, -6.06]], [0.05, 0.05]), rgba('#12123f', 0.7));
    form(c, limb([[3.86, -2.2], [0, -6.06]], [0.05, 0.05]), rgba('#12123f', 0.7));
  });
}

const DOT = 12; // px per metre of these pictures
/** Somebody else's house in the snow at night, (x, y) = on the ground under its middle, k = px per metre. kind 0 = gable, 1 = long side, 2 = tall and narrow, 3 = the church */
export function farHouse(ctx, x, y, k, kind = 0) {
  const picture = art(`far house ${kind}`, 20 * DOT, 20 * DOT, (c) => {
    c.translate(10 * DOT, 19 * DOT);
    c.scale(DOT, DOT);
    const wall = (points) => form(c, points, '#33337a', sh(0, 0.4, 0, -2.6, '#1a1a55', 0.8), sh(5, 0, -1, 0, '#1a1a55', 0.6), sh(-5, -2, -2, -2, '#7a7ccc', 0.6));
    const roof = (points) => form(c, points, '#dfe6fb', sh(5, -3, -1, -5, '#7387d4', 0.9));
    const windows = (places, wide = 0.8, high = 1) => {
      for (const [wx, wy] of places) {
        halo(c, wx, wy, 2, '#ffb257', 0.7, { grain: 0 });
        form(c, (q) => q.rect(wx - wide / 2, wy - high / 2, wide, high), P.g1, sh(0, wy + high, 0, wy - high / 2, '#ff9f45', 0.7));
      }
    };
    if (kind === 0) {
      wall([[-3.4, 0], [-3.4, -3.4], [0, -6.6], [3.4, -3.4], [3.4, 0]]);
      roof([[-4.1, -2.9], [0, -6.8], [4.1, -2.9], [4.1, -3.7], [0, -7.6], [-4.1, -3.7]]);
      windows([[-1.4, -1.8], [1.4, -1.8], [0, -4.3]]);
    } else if (kind === 1) {
      form(c, (q) => q.rect(2.2, -7, 0.9, 2.4), '#4a4288');
      wall([[-5, 0], [-5, -3.2], [5, -3.2], [5, 0]]);
      roof([[-5.7, -3], [-3.9, -6.3], [3.9, -6.3], [5.7, -3]]);
      windows([[-3.3, -1.7], [-1.1, -1.7], [3.2, -1.7]]);
    } else if (kind === 2) {
      wall([[-2.4, 0], [-2.4, -6.2], [0, -8.6], [2.4, -6.2], [2.4, 0]]);
      roof([[-3, -5.8], [0, -8.8], [3, -5.8], [3, -6.6], [0, -9.6], [-3, -6.6]]);
      windows([[-0.9, -1.8], [-0.9, -4.6], [1, -4.6]]);
    } else {
      wall([[-1, 0], [-1, -4], [6, -4], [6, 0]]);
      roof([[-1.4, -3.9], [-0.4, -7], [5.2, -7], [6.6, -3.9]]);
      wall([[-3.4, 0], [-3.4, -9], [-0.4, -9], [-0.4, 0]]);
      roof([[-3.8, -8.8], [-1.9, -16.4], [0, -8.8]]);
      windows([[1.4, -2], [3, -2], [4.6, -2]], 0.6, 1.7);
      windows([[-1.9, -6.8]], 0.9, 1.3);
    }
  }, 1);
  ctx.drawImage(picture, x - 10 * k, y - 19 * k, 20 * k, 20 * k);
}
