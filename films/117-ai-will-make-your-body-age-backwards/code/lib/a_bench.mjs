// The long bench of the Dunedin study: thirty-eight-year-olds in a row, the devices that come down to them, the candles they hold. 1.02 to 1.05
import { art, blob, clamp, dress, form, H, halo, limb, memo, mix, P, personS, plate, prng, scaled, spline, type, W } from '../../../../bausatz/index.mjs';
import { body, candle, fade, rim } from './signs.mjs';

const EDGE = 60;
export const SEAT = 330; // px from one place to the next
export const FLOOR = 884;
export const TALL = 760; // height of a person when standing
const BENCH = FLOOR - 0.265 * TALL;

/** Nine people of the study, all thirty-eight. age = what their body reads */
export const PEOPLE = [
  { look: dress('slate', 'light', { hair: '#2a1a2e' }), hair: 'short', age: 44 },
  { look: dress('plum', 'brown'), hair: 'bun', age: 28 },
  { look: dress(['#39407c', '#ffdf9c', '#171c50'], 'tan', { hair: '#3a2230', jaw: 0.92 }), hair: 'bob', age: 50 },
  { look: dress('indigo', 'light', { hair: '#5a3524' }), hair: 'short', age: 33 },
  { look: dress(['#5a3a72', '#ffd9a0', '#2a1a48'], 'deep'), hair: 'curl', age: 61 },
  { look: dress('slate', 'tan', { hair: '#171233', jaw: 1.08 }), hair: 'short', age: 40 },
  { look: dress('plum', 'light', { hair: '#6a3a2a', jaw: 0.9 }), hair: 'bun', age: 29 },
  { look: dress('indigo', 'brown', { hair: '#120d22' }), hair: 'curl', age: 57 },
  { look: dress(['#3a4a86', '#ffdf9c', '#18204f'], 'light', { hair: '#8a5a34' }), hair: 'bob', age: 36 },
];
export const placeOf = (i) => (i - 4) * SEAT;

/** The room: a long wall with a band of windows, behind it the lamps on the hills. The light comes from the right, where they all look */
export function studyRoom(ctx, pan = 0, light = 1) {
  const wide = W + 1200;
  const picture = art('a study room', wide, H + 2 * EDGE, (c) => {
    c.translate(0, EDGE);
    c.drawImage(memo('a study wall', () => plate(wide, H + 2 * EDGE, (x, y) => clamp(0.3 + 0.7 * (x / wide) ** 1.1 - 0.3 * Math.abs((y - 520) / 700)), [[0, '#17123f'], [0.35, '#2f2360'], [0.62, '#5d3a78'], [0.85, '#a06078'], [1, '#d99a78']])), 0, -EDGE);
    // windows
    const random = prng(41);
    for (let i = 0; i < 9; i++) {
      const x = 60 + i * 350;
      form(c, (q) => q.rect(x, 96, 290, 236), '#1b1a5c', fade(0, 332, 0, 150, '#7a4f8c', 0.75));
      form(c, (q) => blob(q, [[x, 332, 1], [x, 280], [x + 100, 252 + 24 * Math.sin(i * 2)], [x + 200, 286], [x + 290, 262, 1], [x + 290, 332, 1]]), '#19154c');
      for (let k = 0; k < 9; k++) form(c, (q) => q.arc(x + 12 + random() * 266, 292 + random() * 34, 1.6 + 1.6 * random(), 0, 7), P.g2);
      for (const [dx, dy, w, h] of [[-9, -9, 308, 10], [-9, 331, 308, 14], [-9, -9, 10, 354], [289, -9, 10, 354], [141, 0, 7, 332]]) form(c, (q) => q.rect(x + dx, 96 + dy, w, dy === -9 || dy === 331 || dy === 0 ? h : h), '#2a1d58', fade(x + 300, 0, x + 60, 0, '#b8788a', 0.5));
    }
    form(c, (q) => q.rect(0, FLOOR - 26, wide, 400), '#241a52', fade(wide, 0, wide * 0.45, 0, '#c98a78', 0.75), fade(0, FLOOR + 190, 0, FLOOR, '#0f0c34', 0.9));
    form(c, (q) => q.rect(0, FLOOR - 34, wide, 12), '#3a2866', fade(wide, 0, wide * 0.5, 0, '#e8b08a', 0.7));
  });
  ctx.drawImage(picture, -600 + pan, -EDGE, wide, H + 2 * EDGE);
  if (light < 1) {
    ctx.save();
    ctx.globalAlpha *= 0.62 * (1 - light);
    ctx.fillStyle = '#0c0a30';
    ctx.fillRect(-100, -100, W + 200, H + 200);
    ctx.restore();
  }
}
/** The bench over its whole length, y = 0 at the floor. Under every place hangs the same number */
export function bench(ctx, from, to) {
  const top = BENCH;
  for (let x = Math.ceil((from - SEAT / 2) / SEAT) * SEAT; x < to; x += SEAT) {
    for (const dx of [-SEAT / 2 - 12, -SEAT / 2 + 12]) form(ctx, limb([[x + dx, top + 20], [x + dx * 1.06, FLOOR + 6]], [8, 6], 4), '#1a1240', fade(x + dx + 10, 0, x + dx - 4, 0, '#c98a78', 0.7));
  }
  form(ctx, (c) => c.rect(from, top + 2, to - from, 30), '#8a5a4c', fade(0, top + 34, 0, top + 10, '#3a2050', 0.85), fade(0, top, 0, top + 12, '#ffd9a0', 0.85));
}
export function plate38(ctx, x, sway = 0) {
  scaled(ctx, x, BENCH + 32, 1, (c) => {
    for (const dx of [-34, 34]) form(c, limb([[dx, -4], [dx, 26]], [1.6, 1.6], 3), P.g3);
    const card = (q) => q.roundRect(-62, 22, 124, 92, 8);
    form(c, (q) => q.roundRect(-56, 28, 124, 92, 8), 'rgba(12,8,40,.6)');
    body(c, card, '#efdcb8', fade(-62, 0, 40, 0, '#8a6a92', 0.55), rim(card, '#6d4a58', 4, 0.7, { fall: 1 }));
    type(c, '38', 0, 96, { size: 84, color: '#241a52', align: 'center' });
  }, sway);
}
/** One of them on the bench, looking to the right. holds = with both hands in the lap */
export function sitter(ctx, i, t, { arms = 'desk', nod = 0, light = 1, away = 0 } = {}) {
  const { look, hair } = PEOPLE[i];
  personS(ctx, placeOf(i) - 46, FLOOR, TALL, { t: t + i * 1.7, sit: 1, look, hair, arms, nod: nod + 0.05 * Math.sin(t * 0.9 + i * 2), away, l: 0.05, r: 0.55 + 0.45 * light, shade: 0.7, front: 0.4 });
}
const LAP = [150, -0.352 * TALL]; // where the hands lie, from the middle of the place
/** The candle in the hands of a sitter. h = its height when new */
export function heldCandle(ctx, i, t, age, { lit = 1, h = 470 } = {}) {
  const x = placeOf(i) + LAP[0] - 46 + 12;
  const y = FLOOR + LAP[1];
  form(ctx, (c) => c.ellipse(x, y + 4, 42, 9, 0, 0, 7), '#b98a4c', fade(x + 42, 0, x - 20, 0, '#5a3450', 0.8));
  return candle(ctx, x, y, h, { t: t + i, age: 20 + (age - 26) * 1.55, // the whole length of the candle for the ages 28 to 61
    wide: 0.13, lit, run: 0.6, puddle: 0.2, flameSize: 0.19, glow: 2.3 });
}

// ── the devices on their arms ──
/** A jointed brass arm from the rail on the ceiling at (x, y) to its tool at [tx, ty]. bend = side of the elbow */
export function deviceArm(ctx, [x, y], [tx, ty], bend = 1, wide = 9) {
  const [dx, dy] = [tx - x, ty - y];
  const d = Math.hypot(dx, dy);
  const long = Math.max(d * 0.56, 330);
  const off = Math.sqrt(Math.max(0, long ** 2 - (d / 2) ** 2)) * bend;
  const elbow = [x + dx / 2 - (dy / d) * off, y + dy / 2 + (dx / d) * off];
  for (const [a, b, r] of [[[x, y], elbow, wide], [elbow, [tx, ty], wide * 0.8]]) form(ctx, limb([a, b], [r, r * 0.8], 4), '#7a5440', fade(Math.max(a[0], b[0]) + 8, 0, Math.min(a[0], b[0]) - 8, 0, '#ffd9a0', 0.55));
  for (const [px, py, r] of [[...elbow, wide * 1.9], [x, y, wide * 2.2], [tx, ty, wide * 1.3]]) form(ctx, (c) => c.arc(px, py, r, 0, 7), '#b98a5a', fade(px + r, py, px - r, py, '#ffe3b0', 0.8));
  return elbow;
}
/** Cuff around the upper arm with its hose and its dial, squeeze 0..1 */
export function cuff(ctx, x, y, t, squeeze) {
  scaled(ctx, x, y, 1 + 0.03 * squeeze, (c) => {
    const band = [[-44, -34], [38, -40], [44, 32], [-36, 40]];
    body(c, (q) => blob(q, band, { k: 0.2 }), '#c9b0d8', fade(-46, 0, 10, 0, '#4a3478', 0.9), fade(46, 0, 20, 0, '#fff0d8', 0.8));
    form(c, (q) => q.rect(-40, -5, 80, 8), 'rgba(58,34,100,.5)');
  }, -0.06);
}
/** Dial of the cuff, needle 0..1 */
export function gauge(ctx, x, y, r, needle) {
  const face = (c) => c.arc(x, y, r, 0, 7);
  body(ctx, face, '#f3e2c0', rim(face, '#8a5a3c', r * 0.2, 0.95, { fall: 1 }), fade(x - r, y, x + r * 0.3, y, '#8a6a92', 0.5));
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI * (0.8 + (1.4 * i) / 8);
    form(ctx, limb([[x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62], [x + Math.cos(a) * r * 0.76, y + Math.sin(a) * r * 0.76]], [r * 0.025, r * 0.025], 3), '#241a52');
  }
  const a = Math.PI * (0.8 + 1.4 * needle);
  form(ctx, limb([[x, y], [x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62]], [r * 0.06, r * 0.02], 4), '#c2571f');
  form(ctx, (c) => c.arc(x, y, r * 0.09, 0, 7), '#241a52');
}
export const hose = (ctx, points, colour = '#3a2866', wide = 6) => {
  const line = spline(points, 40);
  form(ctx, limb(line, line.map(() => wide), 60), colour);
};
/** Head of the ultrasound, its flat face at (x, y) pressing to the right */
export function probe(ctx, x, y, t) {
  scaled(ctx, x, y, 1, (c) => {
    for (let i = 0; i < 3; i++) {
      const u = (t * 0.9 + i / 3) % 1;
      rim((q) => q.arc(0, 0, 20 + 84 * u, -0.7, 0.7), P.g1, 4, 0.8 * (1 - u) * Math.min(1, u * 5), { open: true, fall: 1 })(c);
    }
    body(c, (q) => blob(q, [[0, -30, 1], [0, 30, 1], [-26, 26], [-52, 13], [-92, 12, 1], [-92, -12, 1], [-52, -13], [-26, -26]], { k: 0.45 }), '#d9c2dc', fade(0, 34, 0, -10, '#4a3478', 0.8), fade(4, 0, -16, 0, '#fff0d8', 0.9));
  });
}
/** Screen of the ultrasound: a cone of echo with a kidney in it */
export function echoScreen(ctx, x, y, w, t, on) {
  scaled(ctx, x, y, w / 200, (c) => {
    const box = (q) => q.roundRect(-108, -84, 216, 168, 14);
    body(c, box, '#4a3478', fade(108, 0, -20, 0, '#e8b08a', 0.7));
    form(c, (q) => q.roundRect(-94, -70, 188, 140, 8), '#0e1240');
    c.save();
    c.beginPath();
    c.roundRect(-94, -70, 188, 140, 8);
    c.clip();
    c.globalAlpha *= on;
    form(c, [[-14, -70], [14, -70], [104, 84], [-104, 84]], '#26306e', fade(0, 74, 0, -40, '#4d5fb0', 0.6));
    const sweep = 0.62 * Math.sin(t * 2.2);
    form(c, [[0, -96], [sweep * 190 - 7, 90], [sweep * 190 + 7, 90]], 'rgba(255,226,160,.35)');
    kidney(c, 6, 14, 86);
    c.restore();
  });
}
const KIDNEY = [[-0.12, -0.5], [0.24, -0.42], [0.36, -0.06], [0.28, 0.34], [-0.04, 0.5], [-0.28, 0.36], [-0.2, 0.14], [-0.02, 0.02], [-0.2, -0.12], [-0.32, -0.34]];
export function kidney(ctx, x, y, h) {
  scaled(ctx, x, y, h, (c) => {
    const shape = (q) => blob(q, KIDNEY);
    body(c, shape, P.g2, fade(-0.3, 0.4, 0.2, -0.2, '#b0602a', 0.75), rim(shape, P.g0, 0.05, 0.8, { fall: 1 }));
    form(c, (q) => blob(q, [[-0.06, -0.2], [0.1, -0.16], [0.14, 0.04], [0.06, 0.22], [-0.08, 0.2], [-0.02, 0.02]]), '#c2702c');
  }, 0.16);
}
/** Little mirror of the dentist, its disc at (x, y), handle to [hx, hy] */
export function dentalMirror(ctx, [x, y], [hx, hy], t) {
  form(ctx, limb([[x, y], [mix(x, hx, 0.3), mix(y, hy, 0.3) + 4], [hx, hy]], [3.4, 4.6, 7], 14), '#d9c2dc', fade(0, y + 10, 0, y - 30, '#fff0d8', 0.7));
  halo(ctx, x, y, 78, P.g1, 0.75 + 0.15 * Math.sin(t * 5), { grain: 0.3 });
  const disc = (c) => c.ellipse(x, y, 19, 24, 0.3, 0, 7);
  body(ctx, disc, P.g0, rim(disc, '#8a5a8c', 5, 0.9, { fall: 1 }));
}
