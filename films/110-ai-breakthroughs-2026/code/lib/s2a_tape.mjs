// The tape measure between you and the machine, row 2.07 and the way into it. It gets shorter and shorter through this part: 30 FEET here, then on the tongue, at the bed, under the skin.
import {
  art, at, blob, clamp, form, H, halo, kf, lin, mix, orb, osc, personS, plate, memo, prng, q4, rgba, ring, s2, scaled, sh, type, W, widthOf, xo,
} from '../../../../bausatz/index.mjs';
import { line, lit } from './line.mjs';
import { LINE, WHO } from './look.mjs';
import { ALL, arm, box, contact, litPlate, sheet, swing } from './s2a_parts.mjs';
import { COUNTER } from './s2a_pharmacy.mjs';

export const TAPE = { base: '#e4d6b0', lit: '#fff8e2', dark: '#7d6f66', ink: '#2b2a35', metal: ['#8b93a4', '#eef3ff', '#3b4258'] };

/** The coil it is rolled up on, seen from the side: (x, y) its middle, r = radius, turned by a */
export function coil(ctx, x, y, r, a = 0, { light = [-1, -1] } = {}) {
  const [lx, ly] = light.map((v) => v * 0.7);
  form(ctx, (c) => c.arc(x, y, r, 0, 7), TAPE.base, sh(x + lx * r, y + ly * r, x - lx * r * 0.2, y - ly * r * 0.2, TAPE.lit, 0.7), sh(x - lx * r * 1.05, y - ly * r * 1.05, x, y, TAPE.dark, 0.75));
  ctx.save();
  ctx.strokeStyle = rgba(TAPE.ink, 0.5);
  ctx.lineWidth = Math.max(1, r * 0.012);
  ctx.beginPath();
  const steps = Math.round(clamp(r * 3, 420, 3600)); // so that it stays round when it fills the picture
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const [angle, far] = [a - u * 11 * 2 * Math.PI, r * mix(0.99, 0.24, u)];
    const [px, py] = [x + Math.cos(angle) * far, y + Math.sin(angle) * far];
    if (i) ctx.lineTo(px, py);
    else ctx.moveTo(px, py);
  }
  ctx.stroke();
  ctx.restore();
  form(ctx, (c) => c.arc(x, y, r * 0.24, 0, 7), TAPE.metal[0], sh(x + lx * r * 0.3, y + ly * r * 0.3, x, y, TAPE.metal[1], 0.9), sh(x - lx * r * 0.3, y - ly * r * 0.3, x, y, TAPE.metal[2], 0.8));
  form(ctx, (c) => {
    for (let i = 0; i < 6; i++) {
      const angle = a + (i / 6) * 2 * Math.PI;
      c.moveTo(x + Math.cos(angle) * r * 0.15, y + Math.sin(angle) * r * 0.15);
      c.arc(x + Math.cos(angle) * r * 0.13, y + Math.sin(angle) * r * 0.13, r * 0.03, 0, 7);
    }
  }, TAPE.metal[2]);
}

/** A stretch of tape lying on the floor, seen from the side: from x0 to x1, its rear edge at y, h high on the screen. step = px between two feet, counted from x0 */
export function lying(ctx, x0, x1, y, h, step) {
  if (x1 - x0 < 1) return;
  form(ctx, box(x0, y + h, x1 - x0, 6), '#0a1a20');
  form(ctx, box(x0, y, x1 - x0, h), TAPE.base, sh(0, y + h, 0, y, TAPE.lit, 0.55), sh(x0 - 30, 0, x0 + 50, 0, TAPE.dark, 0.5));
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, y, x1 - x0, h);
  ctx.clip();
  ctx.fillStyle = TAPE.ink;
  for (let i = 1; x0 + i * (step / 2) < x1; i++) ctx.fillRect(x0 + (i * step) / 2, y, i % 2 ? 2 : 3.5, h * (i % 2 ? 0.34 : i % 10 ? 0.55 : 0.9));
  ctx.restore();
}

// ── 2.07 · an empty hall in the late morning ──
export const FLOOR = 850;
const [YOU, FOOT] = [330, 39.6]; // where you stand, px per foot
const TALL = 742;
const placeOf = (feet) => YOU + 62 + feet * FOOT;

/** Window light on the far wall: three tall leaning fields with bars, from windows behind us */
const PANES = [[640, 380], [1130, 400], [1610, 400]];
const lightOn = (c, x, w) => {
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) {
    const [a, b] = [x + (i * w) / 2 + 9, 70 + j * 226];
    const lean = (y) => (y - 70) * -0.22;
    form(c, [[a + lean(b), b], [a + w / 2 - 18 + lean(b), b], [a + w / 2 - 18 + lean(b + 206), b + 206], [a + lean(b + 206), b + 206]], '#69694a', sh(0, 900, 0, 40, '#eac57e', 0.5));
  }
};
export const hallWall = () => memo('2a hall wall', () => art('2a hall', W + 120, FLOOR + 60, (c) => {
  c.drawImage(litPlate('hall light', W + 120, FLOOR + 60, [1130, 420], 820, [[0, '#0b2b33'], [0.4, '#15484a'], [0.8, '#2f7a6a'], [1, '#5ea886']], { low: 0.1, high: 0.85, seed: 61 }), 0, 0);
  c.translate(60, 60);
  for (const [x, w] of PANES) lightOn(c, x, w);
  form(c, box(-60, 748, W + 120, 42), '#1b4a4a', sh(0, 746, 0, 764, '#a9dcb0', 0.7)); // skirting board
}));
const boards = () => memo('2a boards', () => art('2a boards', W + 120, 340, (c) => {
  c.drawImage(litPlate('boards light', W + 120, 340, [1130, 30], 860, [[0, '#1c1a24'], [0.4, '#4a3a34'], [0.75, '#9a7048'], [1, '#e2b271']], { flat: 0.42, low: 0.1, high: 0.94, seed: 62 }), 0, 0);
  const random = prng(63);
  c.strokeStyle = 'rgba(20,16,26,.5)';
  for (let i = -14; i < 34; i++) { // boards run away from us
    c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(1020 + (i - 10) * 92, 0);
    c.lineTo(1020 + (i - 10) * 190, 340);
    c.stroke();
    const y = 40 + 240 * random();
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(1020 + (i - 10) * mix(92, 190, y / 340), y);
    c.lineTo(1020 + (i - 9) * mix(92, 190, y / 340), y);
    c.stroke();
  }
}));

const PLACES = [30, 20, 10, 6];
/** It comes in three steps, each on its word */
function distance(t, s) {
  const steps = [s.w('how close'), s.w('let a'), s.w('get') - 0.12];
  return {
    steps,
    feet: kf(t, [[steps[0] - 0.16, 30], [steps[0] + 0.42, 20, s2], [steps[1] - 0.14, 20], [steps[1] + 0.4, 10, s2], [steps[2] - 0.2, 10], [steps[2] + 0.22, 6, s2]]),
    stop: s2(lin(steps[2] - 0.12, steps[2] + 0.2, t)),
  };
}

export function morningHall(ctx, t, s) {
  const { steps, feet, stop } = distance(t, s);
  const cam = mix(14, -14, lin(s.a, s.b, t));
  form(ctx, ALL, '#0b2b33');
  ctx.drawImage(hallWall(), -60 + cam * 0.5, -60);
  ctx.drawImage(boards(), -60 + cam, FLOOR - 120);
  // the same windows on the floor, pulled long
  for (const [x, w] of PANES) form(ctx, [[x - 150 + cam, FLOOR - 118], [x + w - 170 + cam, FLOOR - 118], [x + w - 420 + cam, H + 60], [x - 460 + cam, H + 60]], null, (c) => {
    c.globalAlpha *= 0.32;
    sh(0, FLOOR - 160, 0, H + 260, '#ffe2a6', 1)(c);
  });
  const x0 = YOU + 62 + cam;
  const x1 = placeOf(feet) + cam;
  const step = steps.reduce((sum, start) => sum + Math.sin(Math.PI * lin(start - 0.15, start + 0.42, t)), 0);

  // its light goes ahead of it over wall and floor
  ctx.save();
  ctx.beginPath();
  ctx.rect(-60, -60, W + 120, H + 120);
  ctx.clip();
  lit(ctx, [x1, FLOOR + 10], [x1, 214], { reach: 230, strength: 0.42 });
  ctx.restore();
  halo(ctx, x1, FLOOR + 14, 230, LINE.base, 0.5, { flat: 0.18, grain: 0.3 });

  // you and your shadow
  const { look, hair } = WHO.you;
  form(ctx, [[YOU - 60 + cam, FLOOR + 12], [YOU + 44 + cam, FLOOR + 16], [YOU - 190 + cam, H + 60], [YOU - 420 + cam, H + 60]], '#14121e');
  lying(ctx, x0, x1, FLOOR - 13, 30, FOOT);
  const settle = 0.02 * ring(t - steps[2] - 0.2, 2.2, 4);
  const body = [YOU + cam, FLOOR + 14];
  const unit = TALL / 1000;
  scaled(ctx, ...body, unit, (c) => arm(c, look, [14, -764], [mix(64, 100, stop), mix(-478, -470, stop)], { far: true, bend: 1, lit: 0.4 }));
  personS(ctx, ...body, TALL, { t, look, hair, arms: 'none', lean: 0.12 + 0.5 * stop + settle, nod: 0.1 + 0.06 * osc(t), l: 0.25, r: 1, shade: 0.55, front: 0.4 });
  // the near hand rests on the hip and goes up when it is close enough
  const palm = swing([26, -548], [214, -742], stop, 60);
  scaled(ctx, ...body, unit, (c) => {
    c.rotate(-0.012 - 0.045 * stop);
    arm(c, look, [-10, -762], palm, { bend: 1, rim: 1, turn: mix(0.7, -Math.PI / 2 + 0.12, stop), thumb: mix(-1, -1, stop), lit: 1 });
  });

  // the machine, upright as somebody who waits politely
  const lean = 26 * step - 20 * stop + 5 * osc(t, 1, 2);
  const nod = 16 * Math.sin(Math.PI * lin(s.w('you feel') - 0.1, s.w('you feel') + 0.7, t));
  const spine = Array.from({ length: 30 }, (_, i) => {
    const u = i / 29;
    return [x1 - lean * u * u - nod * u ** 4, FLOOR + 2 - 6 * step - u * (636 - 0.5 * nod)];
  });
  contact(ctx, x1, FLOOR + 18, 60, '#0a1a20', 0.7, 0.2);
  coil(ctx, x1 + 36, FLOOR - 20, mix(24, 38, lin(30, 6, feet)), (30 - feet) * 0.9);
  line(ctx, spine, { t, w: 12, alive: 0.6, shiver: 1.4 * stop * (1 - lin(steps[2] + 0.3, steps[2] + 0.8, t)) });

  // the number stands on the tape and shrinks with it
  const span = x1 - x0;
  const size = Math.min(206, 74 + (span - 236) * 0.165);
  const middle = (x0 + x1) / 2;
  const roll = PLACES.slice(1).reduce((sum, _, i) => sum + s2(lin(steps[i] + 0.02, steps[i] + 0.34, t)), 0);
  const wide = widthOf(ctx, '30', { size });
  const gap = 0.24 * size;
  const word = widthOf(ctx, 'FEET', { size });
  const shown = mix(wide, widthOf(ctx, String(PLACES[Math.min(3, Math.round(roll))]), { size }), s2(lin(2.5, 3, roll)));
  const left = middle - (shown + gap + word) / 2;
  const base = FLOOR - 34;
  const enter = xo(lin(s.a + 0.12, s.a + 0.6, t));
  ctx.save();
  ctx.beginPath();
  ctx.rect(left - 0.2 * size, base - 0.86 * size, shown + gap + word + 0.4 * size, 0.92 * size);
  ctx.clip();
  PLACES.forEach((number, i) => {
    const away = i - roll;
    if (Math.abs(away) < 1) type(ctx, String(number), left + shown, base + away * size * 0.95 + (1 - enter) * size, { size, align: 'right', color: '#fff6dc' });
  });
  type(ctx, 'FEET', left + shown + gap, base + (1 - enter) * size, { size, color: '#fff6dc' });
  ctx.restore();
}

/** 2.06 → 2.07: the rule on the counter's edge is a tape on a huge roll. It rolls through the picture, and behind it lies the tape in the morning light */
export function rollsOut(ctx, u, { before, after }) {
  before(ctx);
  const share = s2(u) * 0.7 + u * 0.3;
  const r = mix(720, 600, share);
  const x = mix(-r - 80, W + r + 80, share);
  const ground = mix(640 + (COUNTER.y + COUNTER.rule - 742) * 2.02, FLOOR + 17, share);
  const picture = sheet(0, after);
  // behind the roll the new place: its edge is hidden by the disc, and under it the shadow of the disc
  form(ctx, (c) => {
    c.moveTo(-60, -60);
    c.lineTo(x, -60);
    c.lineTo(x, ground);
    c.lineTo(x - 40, H + 60);
    c.lineTo(-60, H + 60);
  }, null, (c) => c.drawImage(picture, 0, 0));
  const dark = clamp(Math.min(u, 1 - u) * 12);
  halo(ctx, x - 10, ground + 60, 560, '#070d14', 0.85 * dark, { op: 'source-over', flat: 0.36, grain: 0.2 });
  coil(ctx, x, ground - r, r, x / r, { light: [-1, -0.8] });
  void [at, blob, orb, plate, q4];
}
