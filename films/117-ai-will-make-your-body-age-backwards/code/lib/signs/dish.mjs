// The glass dish with your skin cells: dull or glowing, still or sloshing.
import { art, clamp, form, halo, mixHex, P, prng, scaled } from '../../../../../bausatz/index.mjs';
import { body, fade, rim } from './grain.mjs';

/** The cells from above in a circle of 1000 px, dull or young, painted once */
const cellsArt = (young, seed) => art(`117 dish cells ${young} ${seed}`, 1000, 1000, (c) => {
  const random = prng(90 + seed);
  const placed = [];
  for (let tries = 0; tries < 5000 && placed.length < 62; tries++) {
    const [a, d] = [random() * 7, Math.sqrt(random()) * 420];
    const one = [500 + Math.cos(a) * d, 500 + Math.sin(a) * d, 34 + random() * 26];
    if (placed.every(([px, py, r]) => Math.hypot(px - one[0], py - one[1]) > r + one[2] + 4)) placed.push(one);
  }
  for (const [px, py, r] of placed) {
    const turn = random() * 7;
    const outline = Array.from({ length: 7 }, (_, i) => {
      const a = turn + (i / 7) * 2 * Math.PI;
      const far = r * (1 + (random() - 0.5) * 0.3);
      return [px + Math.cos(a) * far * 1.12, py + Math.sin(a) * far];
    });
    const path = (q) => { outline.forEach(([ox, oy], i) => { const [nx, ny] = outline[(i + 1) % 7]; const mid = [(ox + nx) / 2, (oy + ny) / 2]; if (i === 0) q.moveTo(...mid); const [mx, my] = outline[(i + 2) % 7]; q.quadraticCurveTo(nx, ny, (nx + mx) / 2, (ny + my) / 2); }); q.closePath(); };
    if (young) {
      halo(c, px, py, r * 2.1, P.g2, 0.75, { grain: 0.35 });
      body(c, path, '#ffdf94', rim(path, P.g0, r * 0.3, 0.9), fade(px + r, py + r, px - r * 0.2, py - r * 0.3, P.g3, 0.8));
      form(c, (q) => q.ellipse(px + r * 0.1, py, r * 0.36, r * 0.33, 0, 0, 7), '#c97a24', fade(px - r * 0.3, py - r * 0.3, px + r * 0.2, py + r * 0.2, P.g2, 0.7));
    } else {
      body(c, path, '#7d6a94', rim(path, '#a898bd', r * 0.26, 0.8), fade(px + r, py + r, px - r * 0.2, py - r * 0.3, '#463a68', 0.85));
      form(c, (q) => q.ellipse(px + r * 0.1, py, r * 0.36, r * 0.33, 0, 0, 7), '#3a2f5c');
    }
  }
}, 1);

/**
 * dish(ctx, x, y, w, options): a flat glass dish, (x, y) = middle of its bottom on the table, w = px across. The wall is 0.15 w high.
 *
 * tilt    0.15 (flat) … 1 (from right above) = height of the ellipse in shares of its width
 * cells   0..1 how clearly they show · young 0 dull … 1 glowing · spin = turn of the cells in radians
 * slosh   −1 … 1 = the light in it leans to one side, move it with a decaying osc() · lit 0..1 = light in the liquid and its glow on the table
 * glass   0..1 = how clearly the glass itself shows
 */
export function dish(ctx, x, y, w, { t = 0, tilt = 0.3, cells = 1, young = 0, spin = 0, slosh = 0, lit = 0.6, glass = 1, seed = 1 } = {}) {
  scaled(ctx, x, y, w / 1000, (c) => {
    const wall = 150 * Math.sqrt(1 - clamp(tilt * 0.9) ** 2);
    const oval = (r, up = 0, lean = 0) => (q) => q.ellipse(0, -up, r, r * tilt, lean, 0, 7);
    const step = Math.round(clamp(young) * 10) / 10;
    const warm = mixHex(P.lilac, P.g2, step);
    if (lit > 0) {
      halo(c, 0, 0, 900, mixHex(P.violet, '#d08a2c', step), 0.5 * lit, { flat: tilt * 1.15, grain: 0.42 });
    }
    form(c, oval(505, -10), 'rgba(4,7,28,.6)');
    const deep = mixHex('#332f6c', '#a8662a', step); // the liquid seen through the wall
    body(c, oval(486), mixHex('#1d2258', deep, 0.35 + 0.65 * lit), fade(0, 486 * tilt, 0, 486 * tilt - 120 * tilt, mixHex(P.ultra, P.g3, step), 0.7), rim(oval(486), mixHex(P.sky, P.g2, step), 14, 0.7 * glass));
    // the liquid, leaning with the slosh
    const lean = slosh * 0.06;
    const level = wall * 0.42;
    c.save();
    c.beginPath();
    oval(478, level * 0.5)(c);
    c.rect(-478, -level * 0.5 - 400, 956, 400);
    c.clip();
    body(c, oval(474, level, lean), mixHex('#4d4684', '#e2a045', step), fade(-474, 0, 474, 0, mixHex(P.lilac, P.g1, step), 0.8 * lit), rim(oval(474, level, lean), mixHex(P.mist, P.g0, step), 22, 0.9), (q) => {
      for (const [picture, alpha] of [[cellsArt(false, seed), cells], [cellsArt(true, seed), cells * young]]) {
        if (alpha <= 0.01) continue;
        q.save();
        q.globalAlpha *= alpha;
        q.translate(slosh * 26, -level);
        q.rotate(lean);
        q.scale(0.94, 0.94 * tilt);
        q.rotate(spin + 0.02 * Math.sin(t * 0.7));
        q.drawImage(picture, -500, -500, 1000, 1000);
        q.restore();
      }
    });
    c.restore();
    // the glass wall with its light edges
    c.save();
    c.globalAlpha *= glass;
    const side = (q) => { q.ellipse(0, 0, 500, 500 * tilt, 0, 0, Math.PI); q.lineTo(-500, -wall); q.ellipse(0, -wall, 500, 500 * tilt, 0, Math.PI, 0, true); q.closePath(); };
    body(c, side, null, fade(-505, 0, -380, 0, P.c0, 0.5), fade(505, 0, 420, 0, P.c0, 0.35), fade(0, 500 * tilt + 6, 0, 500 * tilt - wall * 0.9, warm, 0.35 * lit));
    c.lineCap = 'round';
    for (const [path, width, colour] of [[oval(500, wall), 5, '#cfe3ff'], [(q) => q.ellipse(0, 0, 500, 500 * tilt, 0, 0.05, Math.PI - 0.05), 5, '#b9d2ff'], [(q) => q.ellipse(0, -wall, 500, 500 * tilt, 0, 0.45, 1.3), 11, '#ffffff'], [(q) => q.ellipse(0, -wall, 500, 500 * tilt, 0, 3.7, 4.25), 9, '#ffffff']]) {
      c.beginPath();
      path(c);
      c.strokeStyle = colour;
      c.lineWidth = width;
      c.stroke();
    }
    rim(oval(500, wall), '#8fb4ff', 13, 0.55, { fall: 1 })(c);
    c.restore();
  });
}
