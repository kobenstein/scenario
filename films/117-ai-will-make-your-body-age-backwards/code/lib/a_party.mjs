// The festive table of 1.05: a wall that the candles light, a string of lamps, the cloth, the cake with the 38.
import { art, clamp, form, H, halo, limb, memo, P, plate, scaled, trace, W } from '../../../../bausatz/index.mjs';
import { figureLine, figureShape } from './a_night.mjs';
import { body, fade, flame, rim } from './signs.mjs';

const EDGE = 60;
/** The wall behind the table. The candles in the middle are the lamp of the picture */
export const partyWall = (ctx) => ctx.drawImage(memo('a party wall', () => plate(W + 2 * EDGE, H + 2 * EDGE, (x, y) => clamp(1.1 - Math.hypot((x - EDGE - 960) / 1240, (y - EDGE - 520) / 900)), [[0, '#1a1346'], [0.22, '#3a2464'], [0.45, '#7c4468'], [0.68, '#c67c4c'], [0.86, '#edb562'], [1, '#ffdf93']], { grain: 0.3 })), -EDGE, -EDGE);

/** Lamps on a cord through the given points, on 0..1 */
export function lightString(ctx, t, points, on = 1) {
  if (points.length > 1) {
    ctx.save();
    ctx.strokeStyle = '#2a1748';
    ctx.lineWidth = 5;
    ctx.beginPath();
    points.forEach(([x, y], i) => {
      if (i === 0) return ctx.moveTo(x, y);
      const [px, py] = points[i - 1];
      ctx.quadraticCurveTo((x + px) / 2, Math.max(y, py) + 26, x, y);
    });
    ctx.stroke();
    ctx.restore();
  }
  points.forEach(([x, y], i) => {
    const glow = on * (0.85 + 0.15 * Math.sin(t * 2.4 + i * 1.9));
    form(ctx, (c) => c.rect(x - 6, y - 4, 12, 14), '#2a1748');
    halo(ctx, x, y + 24, 84, P.g2, 0.7 * glow, { grain: 0.35 });
    form(ctx, (c) => c.ellipse(x, y + 25, 13, 17, 0, 0, 7), P.g1, fade(x, y + 44, x, y + 20, P.g3, 0.5));
  });
}
const DISHES = [[300, 0.92, 0], [560, 0.8, 1], [1360, 0.8, 0], [1640, 0.92, 1], [760, 1.12, 0], [1170, 1.12, 1]]; // x, size, plate or glass
/** The table over the whole width, top = its upper edge */
export function festiveTable(ctx, top) {
  ctx.drawImage(art('a festive table', W + 2 * EDGE, 480, (c) => {
    c.translate(EDGE, 40);
    form(c, (q) => q.rect(-80, 60, 2080, 420), '#33205a', fade(0, 60, 0, 250, '#8a5474', 0.75));
    form(c, (q) => { q.moveTo(-80, 0); q.lineTo(2000, 0); q.lineTo(2000, 76); for (let x = 2000; x > -80; x -= 130) q.quadraticCurveTo(x - 65, 116, x - 130, 76); q.closePath(); }, '#7c5a86', fade(960, 0, 60, 0, '#ffe6b0', 0.95), fade(960, 0, 1860, 0, '#ffe6b0', 0.95), fade(0, 100, 0, 72, '#8a5474', 0.7));
    for (let x = -80; x < 2000; x += 130) form(c, limb([[x, 84], [x + 6, 240], [x - 4, 440]], [5, 9, 12], 12), 'rgba(18,12,52,.42)');
    for (const [x, size, kind] of DISHES) scaled(c, x, 34 + 14 * size, size, (q) => {
      const away = x < 960 ? -1 : 1;
      form(q, [[0, 0], [away * 150, 8], [away * 150, 16], [0, 12]], 'rgba(42,23,72,.45)');
      if (kind) {
        form(q, [[-19, -86], [19, -86], [13, -34], [3, -26], [3, -4], [-3, -4], [-3, -26], [-13, -34]], '#b98a9a', fade(-away * 20, 0, away * 6, 0, '#fff3d0', 0.95));
        form(q, [[-17, -66], [17, -66], [13, -36], [-13, -36]], '#d98a3c', fade(-away * 18, 0, away * 8, 0, P.g1, 0.9));
        form(q, (p) => p.ellipse(0, -2, 20, 5, 0, 0, 7), '#b98a9a', fade(-away * 20, 0, away * 6, 0, '#fff3d0', 0.95));
      } else {
        form(q, (p) => p.ellipse(0, 0, 66, 13, 0, 0, 7), '#6a4a86', fade(-away * 66, 0, away * 30, 0, '#fff3d0', 0.95));
        form(q, (p) => p.ellipse(0, -2, 42, 7, 0, 0, 7), '#8a6a92', fade(-away * 42, 0, away * 20, 0, '#ffe6b0', 0.8));
      }
    });
  }), -EDGE, top - 40, W + 2 * EDGE, 480);
}
/** The light around that cake. It lies behind the people at the table */
export function cakeGlow(ctx, x, y, w, up = 1) {
  scaled(ctx, x, y, (w / 300) * Math.max(0.01, up), (c) => {
    halo(c, 0, -300, 560, P.g2, 0.6, { grain: 0.4 });
    halo(c, 0, -290, 250, P.g1, 0.6, { grain: 0.35 });
  });
}
/** The cake with the wax figures 3 and 8, (x, y) = middle of its foot, w = its width. up 0..1 = it rises */
export function partyCake(ctx, x, y, w, t, up = 1) {
  scaled(ctx, x, y, (w / 300) * Math.max(0.01, up), (c) => {
    c.drawImage(art('a party cake', 400, 260, (q) => {
      q.translate(200, 200);
      form(q, (p) => p.ellipse(0, 4, 186, 18, 0, 0, 7), '#8a6a92', fade(0, -14, 0, 20, '#ffe6b0', 0.8));
      const side = [[-150, -120], [150, -120], [150, 0], [0, 12], [-150, 0]];
      body(q, (p) => trace(p, side), '#9a5638', fade(0, -130, 0, 0, '#e8a860', 0.75), fade(-154, 0, -60, 0, '#3a1f48', 0.75), fade(154, 0, 60, 0, '#3a1f48', 0.75));
      form(q, (p) => p.rect(-150, -66, 300, 13), '#f6e2bd', fade(-154, 0, -40, 0, '#6a4478', 0.8), fade(154, 0, 40, 0, '#6a4478', 0.8));
      const icing = (p) => { p.moveTo(-154, -122); p.lineTo(154, -122); p.lineTo(154, -92); for (let i = 0; i < 11; i++) p.quadraticCurveTo(154 - i * 28 - 14, -92 + 34 + 16 * Math.sin(i * 2.3), 154 - (i + 1) * 28, -92); p.closePath(); };
      body(q, icing, '#fff0d2', fade(-156, 0, -50, 0, '#8a6aa0', 0.75), fade(156, 0, 50, 0, '#8a6aa0', 0.75));
      form(q, (p) => p.ellipse(0, -122, 154, 17, 0, 0, 7), '#fffbe8');
    }), -200, -200);
    for (const [digit, dx] of [['3', -86], ['8', 2]]) {
      const line = figureLine(digit).map(([px, py]) => [dx + px * 0.86, -124 + py * 0.86]);
      const shape = figureShape(line, 11.5);
      const head = line.reduce((a, b) => (b[1] < a[1] ? b : a));
      flame(c, head[0], head[1] - 10, 66, { t: t + dx, glow: 1.7 });
      form(c, shape.map(([px, py]) => [px + 4, py + 2]), '#7c3a3c');
      body(c, shape, '#ffbe6c', rim(shape, '#a8503c', 5, 0.7), fade(0, -268, 0, -200, '#fff0b8', 0.9));
    }
  });
}
