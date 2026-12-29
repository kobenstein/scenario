// Dunedin at the blue hour: the steepest street in the world climbs into the sky, houses stand on it like steps, prams with small lights all the way up. 1.01
import { art, blob, clamp, form, H, halo, limb, memo, mixHex, P, plate, prng, scaled, type, W } from '../../../../bausatz/index.mjs';
import { body, fade, rim } from './signs.mjs';

const EDGE = 60;
const HILLTOP = [1500, 150]; // where the street runs out into the sky
const STEP = [-1010, 1090, 560]; // from there to its near end at distance 1: across, down, half its width
/** A place on the street on the page. z = distance 1 near … 14 at the top, side −1 left edge … 1 right edge. Returns [x, y, scale] */
export const onStreet = (z, side = 0) => [HILLTOP[0] + (STEP[0] + side * STEP[2]) / z, HILLTOP[1] + STEP[1] / z, 1 / z];

export function blueHour(ctx) {
  ctx.drawImage(memo('a blue hour', () => plate(W + 2 * EDGE, H + 2 * EDGE, (x, y) => clamp((y - EDGE) / 640 - 0.1 + 0.14 * Math.cos((x - 500) / 620)), [[0, '#10134a'], [0.3, '#2a2568'], [0.55, '#5b3a80'], [0.75, '#a05f86'], [0.9, '#e09a78'], [1, '#f4c07f']])), -EDGE, -EDGE);
}
/** Stars that come out at the upper end of the street */
export function firstStars(ctx, t, alpha = 1) {
  const list = memo('a first stars', () => { const random = prng(77); return Array.from({ length: 46 }, () => [380 + random() * 1540, random() ** 1.5 * 330, 1 + 1.8 * random() ** 3, random() * 7]); });
  ctx.save();
  ctx.fillStyle = P.g0;
  const base = ctx.globalAlpha;
  for (const [x, y, r, turn] of list) {
    ctx.globalAlpha = base * alpha * (0.45 + 0.35 * Math.sin(t * 1.6 + turn));
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 7);
    ctx.fill();
  }
  ctx.restore();
}
/** The harbour far below on the left: water that keeps the last light, hills, the lamps of the town */
export function harbour(ctx, t) {
  const picture = art('a harbour', W + 2 * EDGE, 560, (c) => {
    c.translate(EDGE, 0);
    form(c, (q) => blob(q, [[-80, 170, 1], [-80, 60], [220, 20], [520, 96], [860, 50], [1300, 120], [2000, 60, 1], [2000, 260, 1], [-80, 260, 1]]), '#4a3478', fade(0, 0, 0, 160, '#7a4f8c', 0.7));
    form(c, [[-80, 158], [2000, 158], [2000, 330], [-80, 330]], '#8a5a8c', fade(0, 158, 0, 270, '#f0b57e', 0.85), fade(900, 0, 300, 0, '#4a3478', 0.8));
    form(c, (q) => blob(q, [[-80, 560, 1], [-80, 250], [160, 236], [420, 300], [760, 280], [1100, 380], [2000, 380, 1], [2000, 560, 1]]), '#241d5a', fade(0, 230, 0, 330, '#41307a', 0.8));
    const random = prng(5);
    for (let i = 0; i < 90; i++) {
      const [x, y] = [-40 + random() * 900, 268 + random() ** 0.8 * 250];
      c.globalAlpha = 0.35 + 0.6 * random();
      form(c, (q) => q.arc(x, y, 1.2 + 2.2 * random(), 0, 7), random() < 0.8 ? P.g2 : P.g0);
    }
  });
  ctx.drawImage(picture, -EDGE, 470, W + 2 * EDGE, 560);
}
/** The street itself, a ramp to the sky, wet with the last light. climb = how far we have come up */
export function street(ctx, climb = 0) {
  const at = (z, side) => onStreet(z, side).slice(0, 2);
  const left = [];
  const right = [];
  for (let i = 0; i <= 20; i++) {
    const z = 0.9 * (18 / 0.9) ** (i / 20);
    left.push(at(z, -1));
    right.push(at(z, 1));
  }
  form(ctx, [[-80, 1200], [-80, 1010], at(2.2, -1.9), at(5, -1.7), at(18, -1.5), at(18, 1.5), at(5, 2.4), [2000, 640], [2000, 1200]], '#1c1850');
  form(ctx, [...left, ...right.toReversed()], '#392c6c', fade(HILLTOP[0], HILLTOP[1], 1180, 520, '#c98a86', 0.85), fade(300, 1100, 900, 700, '#1d184e', 0.8));
  ctx.save();
  ctx.lineCap = 'butt';
  for (let i = 0; i < 26; i++) { // slabs of concrete, New Zealand paves its steepest street with them
    const z = 0.8 * 1.13 ** (i - ((climb * 6) % 1));
    if (z > 15) break;
    const [a, b] = [at(z, -1), at(z, 1)];
    ctx.strokeStyle = 'rgba(20,16,66,.55)';
    ctx.lineWidth = Math.max(0.7, 7 / z);
    ctx.beginPath();
    ctx.moveTo(...a);
    ctx.lineTo(...b);
    ctx.stroke();
  }
  ctx.restore();
  for (const side of [-1, 1]) form(ctx, [at(0.9, side), at(18, side), at(18, side * 1.12), at(0.9, side * 1.09)], '#6b4f8c', fade(HILLTOP[0], HILLTOP[1], 1200, 600, '#f0b98a', 0.8));
}

const TALL = [0.78, 0.92, 0.7, 1.02, 0.84];
/** Height of the wall of a house in shares of its width */
export const houseTall = (kind) => TALL[kind % 5];
export const HOUSE_FOOT = 0.36; // the wall goes this far below its foot, into the slope
const WALLS = ['#4a3a80', '#33306f', '#5a3f7c', '#2f3a78', '#4c3570', '#3a2f6c'];
/** A wooden house on its step. (x, y) = middle of its foot, w = its width, kind = which one, lit 0..1 = lamps behind the windows, side = where the street lies, for the light on its wall */
export function house(ctx, x, y, w, kind, { lit = 1, side = 1 } = {}) {
  const tall = houseTall(kind);
  const picture = art(`a house ${kind} ${side} ${w > 260 ? 2 : 1}`, 900, 1300, (c) => {
    c.translate(450, 860);
    scaled(c, 0, 0, 600, (q) => {
      const box = [[-0.5, -tall], [0.5, -tall], [0.5, HOUSE_FOOT], [-0.5, HOUSE_FOOT]];
      const wall = WALLS[kind % WALLS.length];
      form(q, box, wall, fade(0, 0.36, 0, -0.3, '#17144a', 0.9), fade(side * 0.5, 0, side * -0.25, 0, '#8a5f92', 0.6));
      for (let v = -tall + 0.06; v < 0.3; v += 0.055) form(q, (p) => p.rect(-0.5, v, 1, 0.006), 'rgba(16,12,54,.35)'); // boards
      const gable = kind % 2 === 0;
      const ridge = gable ? [[-0.6, -tall + 0.02], [0, -tall - 0.42], [0.6, -tall + 0.02]] : [[-0.58, -tall + 0.02], [-0.34, -tall - 0.3], [0.34, -tall - 0.3], [0.58, -tall + 0.02]];
      form(q, ridge, '#1d1a54', fade(side * 0.6, 0, 0, 0, '#c07c7c', 0.75), fade(0, -tall - 0.45, 0, -tall - 0.1, '#5a4390', 0.7));
      form(q, [[0.2, -tall - 0.44], [0.3, -tall - 0.44], [0.3, -tall - 0.12], [0.2, -tall - 0.18]], '#2a2262', fade(0.3, 0, 0.2, 0, '#8a5f92', 0.6));
      // porch
      form(q, [[-0.55, -0.4], [0.55, -0.4], [0.6, -0.32], [-0.6, -0.32]], '#231d5c', fade(0, -0.4, 0, -0.32, '#8c6496', 0.6));
      for (const px of [-0.52, -0.18, 0.18, 0.52]) form(q, (p) => p.rect(px - 0.012, -0.32, 0.024, 0.34), '#6d5296');
      form(q, (p) => p.rect(-0.08, -0.27, 0.16, 0.29), '#171347');
    });
  }, 1);
  const glow = art(`a windows ${kind}`, 900, 1300, (c) => {
    c.translate(450, 860);
    scaled(c, 0, 0, 600, (q) => {
      const panes = [[-0.4, -tall + 0.14, 0.24, 0.24], [0.16, -tall + 0.14, 0.24, 0.24], [-0.42, -0.26, 0.24, 0.2], [0.18, -0.26, 0.24, 0.2]].filter((_, i) => (kind * 3 + i) % 4 !== 1);
      for (const [px, py, pw, ph] of panes) {
        form(q, (p) => p.rect(px, py, pw, ph), P.g2, fade(0, py, 0, py + ph, P.g1, 0.9));
        form(q, (p) => p.rect(px + pw / 2 - 0.008, py, 0.016, ph), '#2a2262');
        form(q, (p) => p.rect(px, py + ph / 2 - 0.007, pw, 0.014), '#2a2262');
        halo(q, px + pw / 2, py + ph / 2, 0.27, P.g3, 0.5, { grain: 0.4 });
      }
    });
  }, 1);
  const size = w / 600;
  ctx.save();
  ctx.drawImage(picture, x - 450 * size, y - 860 * size, 900 * size, 1300 * size);
  if (lit > 0) {
    ctx.globalAlpha *= clamp(lit);
    ctx.drawImage(glow, x - 450 * size, y - 860 * size, 900 * size, 1300 * size);
  }
  ctx.restore();
}
/** A pram with its hood up, (x, y) = the ground between its wheels, w = its length. lit 0..1 = a small light under the hood, rock = angle */
export function pram(ctx, x, y, w, kind, { lit = 0, rock = 0 } = {}) {
  const colour = ['#7a5aa8', '#4d5fb0', '#8a5a8e', '#5a4a94'][kind % 4];
  const grade = w > 130 ? 260 : w > 60 ? 130 : 64;
  const picture = (on) => art(`a pram ${kind % 4} ${grade} ${on}`, grade * 1.6, grade * 1.5, (c) => {
    scaled(c, grade * 0.8, grade * 1.36, grade / 100, (q) => {
      for (const px of [-30, 26]) {
        rim((p) => p.arc(px, -13, 11.5, 0, 7), '#e8c39a', 2.4, 0.95)(q);
        form(q, (p) => p.arc(px, -13, 3, 0, 7), '#e8c39a');
        for (let a = 0; a < 3; a++) form(q, limb([[px - 11 * Math.cos(a * 1.05), -13 - 11 * Math.sin(a * 1.05)], [px + 11 * Math.cos(a * 1.05), -13 + 11 * Math.sin(a * 1.05)]], [0.6, 0.6], 3), '#b98f8c');
      }
      form(q, limb([[-34, -28], [0, -18], [32, -28]], [1.6, 1.8, 1.6], 12), '#d9ae90');
      form(q, limb([[38, -46], [56, -64], [64, -66]], [1.8, 1.8, 2.4], 10), '#d9ae90');
      const tub = [[-46, -56, 1], [44, -56, 1], [40, -36], [22, -26], [-24, -26], [-42, -38]];
      if (on) { halo(q, -4, 0, 72, '#e79a55', 0.75, { flat: 0.2, grain: 0.5, op: 'source-over' }); halo(q, -20, -66, 46, P.g2, 0.9, { grain: 0.35 }); }
      if (on) form(q, (p) => p.ellipse(-14, -62, 24, 17, 0, 0, 7), P.g1);
      body(q, (p) => blob(p, tub, { k: 0.4 }), colour, fade(0, -26, 0, -50, '#1a164c', 0.75), on && fade(-46, -60, 10, -30, '#ffcf83', 0.75));
      const hood = [[-47, -57, 1], [-50, -82], [-26, -101], [2, -96], [6, -86], [-8, -70], [-14, -57, 1]];
      body(q, (p) => blob(p, hood, { k: 0.5 }), mixHex(colour, '#1a164c', 0.25), fade(-54, 0, -20, 0, '#e8b4a0', 0.55), on && fade(6, -76, -26, -80, '#ffd992', 0.95));
    });
  });
  scaled(ctx, x, y, w / 100, (c) => {
    form(c, (q) => q.ellipse(4, 1, 52, 5, 0, 0, 7), 'rgba(16,12,54,.55)');
    if (lit < 1) c.drawImage(picture(0), -80, -136, 160, 150);
    if (lit > 0) {
      c.save();
      c.globalAlpha *= lit;
      c.drawImage(picture(1), -80, -136, 160, 150);
      c.restore();
    }
  }, rock);
}
/** A street sign on its post, (x, y) = foot, h = px to the board */
export function townSign(ctx, x, y, h) {
  form(ctx, [[x - 9, y], [x + 9, y], [x + 8, y - h - 150], [x - 8, y - h - 150]], '#1a164c', fade(x + 10, 0, x - 6, 0, '#c98a86', 0.8));
  const [left, top, wide, tall] = [x - 268, y - h - 130, 536, 158];
  const board = (c) => c.roundRect(left, top, wide, tall, 12);
  form(ctx, (c) => c.roundRect(left + 7, top + 9, wide, tall, 12), '#100e3c');
  body(ctx, board, '#1d2a72', fade(left + wide, 0, left + wide * 0.4, 0, '#4a3f92', 0.7), rim(board, P.g1, 5, 0.95, { fall: 1 }));
  type(ctx, 'DUNEDIN', x, top + 88, { size: 78, font: 'sans', weight: 700, sp: 0.12, color: P.g1, align: 'center' });
  type(ctx, 'NEW ZEALAND', x, top + 131, { size: 31, font: 'sans', weight: 600, sp: 0.26, color: P.cream, align: 'center' });
}
