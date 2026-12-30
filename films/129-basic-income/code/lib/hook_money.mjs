// The money that was promised: an open envelope on a lectern (H.07, H.08), and the band of checks out of Washington that stops (H.09 to H.11).
import { art, bk, form, H, halo, lin, memo, mix, osc, P, personF, plate, prng, rgba, ring, s2, sh, soft, spline, spoken, W, words, xo, zoomTo } from '../../../../bausatz/index.mjs';
import { beltCheck, capitol, checkBelt, ENVELOPE, envelope, crowd, dusk, placed, PROMISE, promise, stamp, TONE } from './signs.mjs';

const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

// ── H.07, H.08 · from behind the lectern ──
const DESK = [[262, 470], [1658, 470], [2060, 1130], [-140, 1130]];
const MONEY = { x: 850, y: 740, w: 640 };
const FAN = { x: MONEY.x, y: MONEY.y - 150, r: 520 };
const hallArt = () => memo('129 lecture hall', () => plate(W, H, (x, y) => 0.1 + 0.3 * Math.exp(-((Math.hypot((x - 850) * 0.5, y - 520) / 380) ** 1.8)), [[0, '#070a28'], [0.4, '#161d60'], [1, '#6a4a7e']], { grain: 0.26, seed: 21 }));
const lecternArt = () => art('129 lectern', W, 700, (c) => {
  c.translate(0, -400);
  const [base, lit, dark] = TONE.board;
  form(c, DESK, base, sh(700, 1160, 850, 640, lit, 0.95), sh(-60, 900, 420, 800, dark, 0.95), sh(2000, 860, 1400, 760, dark, 0.9), sh(900, 440, 900, 560, dark, 0.6));
  const random = prng(5);
  c.save();
  c.beginPath();
  DESK.forEach(([x, y]) => c.lineTo(x, y));
  c.clip();
  c.strokeStyle = rgba('#331d1d', 0.3);
  c.lineWidth = 3;
  for (let i = 0; i < 34; i++) { // the grain of the wood runs away from us
    const u = random();
    c.beginPath();
    c.moveTo(mix(262, 1658, u), 470);
    c.quadraticCurveTo(mix(60, 1860, u) + 14 * random(), 760, mix(-140, 2060, u), 1130);
    c.stroke();
  }
  c.restore();
  // the edge that keeps the pages from sliding off lies behind the paper: a brass rail
  form(c, [[250, 456], [1670, 456], [1676, 478], [244, 478]], TONE.brass[0], sh(850, 0, 1500, 0, TONE.brass[2], 0.9), sh(860, 452, 860, 472, TONE.brass[1], 0.9));
}, 1);
/** The rows of the audience, dark against the light that comes from the lectern */
const ROWS = [{ y: 640, h: 560, step: 176, shift: 40, haze: 0.42 }, { y: 560, h: 430, step: 138, shift: -30, haze: 0.56 }, { y: 496, h: 320, step: 104, shift: 10, haze: 0.68 }, { y: 452, h: 240, step: 80, shift: -14, haze: 0.78 }];
const heads = ROWS.map(({ y, h, step, shift }, row) => Array.from({ length: Math.ceil(W / step) + 2 }, (_, i) => {
  const jitter = 0.16 * step * Math.sin(i * 7.3 + row * 3.1);
  return { row, i, x: i * step - step / 2 + shift + jitter, y: y - 0.6 * h, h: h * (1 + 0.05 * Math.sin(i * 3.7 + row)), n: (i * 5 + row * 7) % 12 };
}));
function audience(ctx, t, given) {
  for (const row of [3, 2, 1, 0]) {
    const { h, haze } = ROWS[row];
    for (const { i, x, y, n, h: tall } of heads[row]) {
      const size = tall / 1000;
      const sway = osc(t, 3, i * 1.7 + row);
      stamp(ctx, `listener ${n} ${row}`, 420, 620, (c) => {
        personF(c, 210, 1010, 1000, { ...crowd(n * 5 + 1), l: 0.9, r: 0.9, nod: -0.1 + 0.1 * (n % 3), turn: 0.25 * Math.sin(n * 2.2) });
        c.globalCompositeOperation = 'source-atop';
        c.fillStyle = rgba('#141a56', haze);
        c.fillRect(0, 0, 420, 620);
      }, x + sway - 210 * size, y - 10 * size, size);
      if (given === null) continue;
      const share = bk(lin(0, 0.42, t - given + 0.1 - 0.0003 * Math.abs(x - MONEY.x) - 0.06 * (3 - row)));
      if (share > 0) envelope(ctx, x + sway, y + (0.42 - 0.08 * share) * h, 0.24 * h * share, { rot: 0.08 * Math.sin(i * 2.7), den: 0.5 });
    }
    if (given !== null) halo(ctx, 960, ROWS[row].y - 0.2 * h, 900, P.amber, 0.1 * s2(lin(given, given + 0.8, t)));
  }
}
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const NOTE = { w: 150, h: 470 };
const fanAngle = (i, open) => (i - 5.5) * mix(0.012, 0.262, open);
function fan(c, t, s) {
  const out = s.w('every month') - 0.3;
  if (t < out) return;
  const up = xo(lin(out, out + 0.45, t));
  for (let i = 0; i < 12; i++) {
    const open = bk(lin(out + 0.12, out + 0.95, t), 1.1);
    placed(c, FAN.x, FAN.y + (1 - up) * 330, 1, fanAngle(i, open), (q) => {
      form(q, rect(-NOTE.w / 2 + 5, -FAN.r + 6, NOTE.w, NOTE.h), rgba('#2a1834', 0.4));
      stamp(q, `month ${i}`, NOTE.w, NOTE.h, (n) => {
        form(n, rect(1, 1, NOTE.w - 2, NOTE.h - 2), P.g2, sh(-20, 0, 90, 60, P.g0, 0.9), sh(NOTE.w + 30, NOTE.h, 60, 150, P.g4, 0.85), sh(NOTE.w + 6, 0, NOTE.w - 26, 0, P.g4, 0.6));
        n.strokeStyle = rgba(P.g5, 0.5);
        n.lineWidth = 3;
        n.strokeRect(12, 12, NOTE.w - 24, NOTE.h - 24);
      }, -NOTE.w / 2, -FAN.r, 1, 1);
      words(q, 1, [{ w: MONTHS[i], t: 0 }], 0, -FAN.r + 82, { size: 64, align: 'center', color: '#3a2146' });
    });
  }
}
const inkBlue = '#4a4668';
export function lecternShot(T) {
  return (ctx, t, s) => {
    const push = s2(lin(s.a, s.b, t));
    ctx.save();
    ctx.translate(960, 640);
    ctx.scale(1.13 - 0.13 * push, 1.13 - 0.13 * push);
    ctx.translate(-960, -640);
    ctx.drawImage(hallArt(), -40, -30, W + 80, H + 60);
    audience(ctx, t, s.w('everyone'));
    ctx.drawImage(lecternArt(), 0, 400);
    halo(ctx, MONEY.x, 700, 880, P.amber, 0.34, { flat: 0.6 });
    // the lamp: its shade is above the picture, we see its stem and its light
    form(ctx, [[1540, 474], [1556, 474], [1568, -20], [1552, -20]], TONE.brass[0], sh(1532, 0, 1552, 0, TONE.brass[1], 0.9), sh(1572, 0, 1556, 0, TONE.brass[2], 0.9));
    form(ctx, (q) => q.ellipse(1550, 476, 74, 17, 0, 0, 7), TONE.brass[0], sh(1480, 470, 1560, 480, TONE.brass[1], 0.9), sh(1640, 490, 1560, 480, TONE.brass[2], 0.9));
    // the envelope casts its shadow away from the lamp
    const shadow = soft('129 envelope shadow', 760, 620, (c) => form(c, rect(60, 60, 640, 500), '#1d1030'), 16);
    ctx.save();
    ctx.globalAlpha *= 0.7;
    ctx.drawImage(shadow, MONEY.x - 410, MONEY.y - 330, 760, 620);
    ctx.restore();
    const size = MONEY.w / ENVELOPE.w;
    envelope(ctx, MONEY.x, MONEY.y, MONEY.w, { open: true, glow: 0.55, den: 1.5, note: (c) => { c.scale(1 / size, 1 / size); c.translate(-MONEY.x, -(MONEY.y - 180 * size)); fan(c, t, s); } });
    words(ctx, t, spoken(T, 'basic', 'income', s.a, {}), MONEY.x, MONEY.y + 112, { size: 104, align: 'center', color: '#35264f' });
    // in pencil beside it, as somebody noted it down
    placed(ctx, 1262, 742, 1, 0.045, (c) => {
      form(c, [[-28, -86], [404, -86], [404, 172], [-28, 172]], rgba('#1d1030', 0.4));
      form(c, [[-40, -98], [392, -98], [392, 160], [-40, 160]], '#d9cbb8', sh(-60, -120, 200, 60, '#fff3d8', 0.9), sh(420, 180, 200, 50, '#8f7a78', 0.7));
      words(c, t, spoken(T, 'one', 'possible', s.a, { 0: 'one', 1: 'possible' }), 4, 18, { size: 84, font: 'italic', color: inkBlue });
      words(c, t, spoken(T, 'answer', undefined, s.a, { 0: 'answer' }), 4, 106, { size: 84, font: 'italic', color: inkBlue });
    });
    placed(ctx, 1424, 966, 1, -0.32, (c) => pencil(c));
    ctx.restore();
  };
}
/** The pencil the note was written with */
const pencil = (c) => {
  form(c, rect(8, 10, 300, 16), rgba('#1d1030', 0.4));
  form(c, [[0, 0], [34, -10], [34, 10]], '#e8c9a0', sh(0, 12, 0, -4, '#8a5422', 0.6));
  form(c, [[0, 0], [11, -3], [11, 3]], '#2a2146');
  form(c, rect(34, -10, 240, 20), P.g3, sh(0, -13, 0, 3, P.g0, 0.9), sh(0, 14, 0, 0, P.g5, 0.9));
  form(c, rect(274, -10, 14, 20), TONE.steel[0], sh(0, -12, 0, 4, TONE.steel[1], 1));
  form(c, rect(288, -9, 20, 18), '#b06a78', sh(0, 12, 0, -4, '#5a2f4a', 0.7));
};

// ── H.09 to H.11 · the band ──
export const GATE = { x: 470, y: 610, w: 700 };
/** The dome of the Capitol on the screen */
export const domeOutline = () => {
  const k = GATE.w / 1000;
  const [x, y] = [GATE.x, GATE.y - 370 * k];
  return Array.from({ length: 41 }, (_, i) => {
    const a = mix(-Math.PI / 2, Math.PI / 2, i / 40);
    return [x + Math.sin(a) * 124 * k, y - Math.cos(a) * 222 * k];
  });
};
const capitalNight = () => art('129 capital night', W, H, (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.1 + 0.62 * Math.exp(-((Math.hypot((x - 480) * 0.6, y - 420) / 420) ** 1.5)) + 0.12 * (y > 610 ? 1 : 0), [[0, '#070a28'], [0.3, '#131a5c'], [0.65, '#3b3a92'], [1, '#c07a58']], { grain: 0.28, seed: 31 }), 0, 0);
  const random = prng(9);
  for (let i = 0; i < 70; i++) {
    const [x, y, r] = [random() * W, random() * 420, 0.7 + 1.3 * random()];
    form(c, (q) => q.arc(x, y, r, 0, 7), rgba(P.cream, 0.2 + 0.4 * random()));
  }
  form(c, [[0, 608], [W, 608], [W, H], [0, H]], '#0f1548', sh(470, 600, 900, 900, '#4a3f86', 0.7));
  for (let i = 0; i < 9; i++) { // trees of the Mall
    const x = 900 + i * 128;
    form(c, (q) => { q.ellipse(x, 588 - 8 * (i % 3), 46 + 6 * (i % 2), 40, 0, 0, 7); q.rect(x - 4, 590, 8, 30); }, '#0d1344', sh(x - 60, 0, x + 10, 0, '#3d3f8c', 0.7));
  }
}, 1);
/** How far the band has run at second t: it races, then stands within a moment */
const RUN = 0.42;
const bandRun = (t, stop) => {
  const brake = 0.2;
  const rest = t < stop ? RUN * (t - stop) : RUN * brake * (1 - Math.exp(-(t - stop) / brake)) * 0.5;
  return rest + 0.04 - RUN * brake * 0.5;
};
/** Camera of H.11: the whole picture, then one check that fills it */
function bandCamera(t, s) {
  const { x, y, w } = beltCheck(4, 0.04);
  const near = 1500 / ((w * PROMISE.amount[2]) / PROMISE.w);
  const size = w / PROMISE.w;
  const top = y + 8 * (w / 380) - PROMISE.h * size;
  const field = (box, s0) => {
    const cx = x - w / 2 + (box[0] + box[2] / 2) * size;
    const cy = top + (box[1] + box[3] / 2) * size;
    return { s: s0, x: 960 - cx * s0, y: 500 - cy * s0 };
  };
  const both = field([PROMISE.amount[0] - 90, PROMISE.amount[1] - 40, PROMISE.amount[2], PROMISE.math[1] + PROMISE.math[3] - PROMISE.amount[1] + 40], near * 0.86);
  const math = field(PROMISE.math, near);
  const amount = s.w('amount');
  const first = zoomTo({ s: 1, x: 0, y: 0 }, both, s2(lin(amount - 0.75, amount + 0.02, t)));
  return zoomTo(first, math, s2(lin(s.w('math') - 0.15, s.b + 0.1, t)));
}
/** The empty box for the math on the screen, for the way out */
export function mathField(t, s) {
  const { x, y, w } = beltCheck(4, 0.04);
  const cam = bandCamera(t, s);
  const size = w / PROMISE.w;
  const top = y + 8 * (w / 380) - PROMISE.h * size;
  const [bx, by, bw, bh] = PROMISE.math;
  const at = ([px, py]) => [cam.x + (x - w / 2 + px * size) * cam.s, cam.y + (top + py * size) * cam.s];
  return [[bx, by], [bx + bw, by], [bx + bw, by + bh], [bx, by + bh]].map(at);
}
// more than the band can carry: checks that fly out of the dome over our heads
const ARC = spline([[470, 330], [640, 214], [900, 176], [1230, 232], [1600, 330], [2240, 420]], 120);
const FLYING = 11;
function flyingChecks(ctx, t, stop) {
  const run = bandRun(t, stop) * 1.05;
  const fall = 26 * ring(t - stop, 1.6, 3.5);
  const at = Array.from({ length: FLYING }, (_, i) => (((i / FLYING + run) % 1) + 1) % 1).map((u, i) => ({ u, i })).sort((a, b) => a.u - b.u);
  for (const { u, i } of at) {
    const [x, y] = ARC[Math.floor(u * 119.99)];
    const [nx, ny] = ARC[Math.min(119, Math.floor(u * 119.99) + 1)];
    const v = (u * 119.99) % 1;
    const wide = mix(26, 470, u ** 1.5);
    const aside = (i % 3 - 1) * 0.34 * wide;
    placed(ctx, mix(x, nx, v), mix(y, ny, v) + aside + fall * u, wide / 380, 0.16 * Math.sin(u * 9 + i * 1.7) - 0.05, (c) => {
      c.transform(1, 0.12 * Math.sin(u * 7 + i), 0, 1, 0, 0);
      c.globalAlpha *= s2(lin(0, 0.08, u));
      promise(c, -190, -84, 380, { den: 0.5 });
    });
  }
}
export function bandShot(ctx, t, s) {
  const stop = s.w('stops') - 0.02;
  const cam = bandCamera(t, s);
  const late = t - stop;
  const shake = 9 * ring(late, 4.2, 6);
  ctx.save();
  ctx.translate(cam.x + shake, cam.y);
  ctx.scale(cam.s, cam.s);
  ctx.drawImage(capitalNight(), 0, 0);
  capitol(ctx, GATE.x, GATE.y, GATE.w, { den: 1 });
  flyingChecks(ctx, t, stop);
  checkBelt(ctx, { run: bandRun(t, stop), jolt: late < 0 ? -0.35 : 1.3 * ring(late + 0.02, 1.9, 4.5) - 0.35 * Math.exp(-late * 12), label: null, den: 3 });
  const said = (from, to, x, y, options) => words(ctx, t, spoken(s.T, from, to, s.a, options.map), x, y, options);
  said('Elon', 'Musk', 640, 864, { size: 96, color: P.g1, map: { 1: 'MUSK:' } });
  said('send', 'checks', 1110, 860, { size: 52, font: 'sans', weight: 700, sp: 4, map: { 2: 'CHECKS' } });
  ctx.restore();
  const near = s2(lin(1.5, 5, cam.s));
  if (near > 0) dusk(ctx, 1000, 560, 1300, 0.6 * near);
}
