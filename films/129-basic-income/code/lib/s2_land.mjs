// The land that hangs on a paycheck, by day: a golden floor comes in under everything (2.05), and the same floor from its edge, on pillars of rolled up paychecks (2.35, 2.36).
import { castShadow, form, glide, H, halo, lin, memo, mix, mixHex, P, personF, plate, rgba, ring, s2, sh, stage, type, W, words, xo } from '../../../../bausatz/index.mjs';
import { chances, clod, crowd, floorEye, hangingLand, paycheck, placed, stamp, thread, TONE } from './signs.mjs';
import { DAY, INK, rect } from './s2_parts.mjs';

// ── 2.05 · it slides in, and it holds ──
const LAND = stage({ x: 0, h: 2.6, d: 12, yh: 590, f: 1500 });
const sky = () => memo('129 morning sky', () => plate(W + 200, 1000, (x, y) => 0.1 + 0.62 * (y / 700) ** 1.7 + 0.4 * Math.exp(-((Math.hypot((x - 1420) * 0.7, y - 690) / 330) ** 1.6)), [[0, '#33427f'], [0.35, DAY.dove], [0.62, '#c39aa6'], [0.82, DAY.peach], [1, DAY.white]], { grain: 0.24, seed: 311 }));
/** All that hangs there, far to near. haze: 0, .35, .6 only */
const TOWNS = [
  { kind: 'houses', x: 1105, y: 520, w: 150, us: [0.5, 0.56], seed: 5, haze: 0.6, deep: 0.8 },
  { kind: 'town', x: 330, y: 508, w: 170, us: [0.2, 0.26], seed: 8, haze: 0.6, deep: 0.8 },
  { kind: 'shop', x: 1475, y: 505, w: 160, us: [0.68, 0.73], seed: 3, haze: 0.6, deep: 0.8 },
  { kind: 'block', x: 830, y: 505, w: 255, us: [0.4, 0.48], seed: 2, haze: 0.35 },
  { kind: 'street', x: 1290, y: 555, w: 270, us: [0.58, 0.66], seed: 9, haze: 0.35 },
  { kind: 'home', x: 205, y: 640, w: 430, us: [0.1, 0.24], seed: 1, deep: 0.85 },
  { kind: 'doctor', x: 1690, y: 655, w: 460, us: [0.76, 0.93], seed: 4, deep: 0.8 },
];
const PERCH = { x: 700, y: LAND.Y(0.34, 0), w: 215 }; // your little board, a hand's breadth above where the floor will be
const YOU_H = 1.75 * LAND.k(0);
export function floorComes(ctx, t, s) {
  const come = s.w('came') - 0.12;
  const land = s.w('works');
  const held = Math.max(0, t - land);
  const rise = s2(lin(come, land + 1.4, t));
  // the camera steps back a little when it holds, so you see how far it goes
  const size = glide(t, [[s.a - 0.8, 1.13], [come, 1.1], [land + 1.2, 1.0], [s.b + 1, 0.985]]);
  const S = stage({ x: 0, h: 2.6, d: 12, yh: 590, f: 1500 });
  ctx.save();
  ctx.translate(PERCH.x + 100, 690);
  ctx.scale(size, size);
  ctx.translate(-PERCH.x - 100, -690);
  ctx.drawImage(sky(), -100, -90, W + 200, 1000);
  // under the horizon there is nothing yet, only depth
  form(ctx, rect(-160, 588, W + 320, 620), '#4a5590', sh(0, 580, 0, 760, '#c79aa4', 0.95), sh(0, 1140, 0, 800, DAY.deep, 0.9));
  halo(ctx, 1420, 600, 620, DAY.glow, 0.7);
  const C = paycheck({ x: 950, y: -200, w: 2120, rot: -0.012, wave: 12, t, glow: 0.35, den: 1.5 });
  // the floor: every row of boards races in from the horizon, the ones under you first
  const mine = Math.round(((PERCH.x - W / 2) / LAND.k(0)) / 0.62);
  const slide = (i) => {
    const late = Math.abs(i - mine) * 0.016;
    const u = lin(come + late, land - 0.12 + late * 0.9, t);
    if (u <= 0) return Infinity;
    return 84 * (1 - u) ** 2.6 - 0.35 * ring(t - (land - 0.12 + late * 0.9), 2.6, 7);
  };
  if (t > come) {
    floorEye(ctx, S, { x0: -34, x1: 34, z0: -13, z1: 74, plank: 0.62, long: 5.2, light: [7, 22, 24], slide, tones: ['#a8663c', '#dc9c42', '#ffe39a'], fog: '#f0b08a', seed: 4 });
    const lies = s2(lin(land - 0.5, land + 0.5, t));
    halo(ctx, 1420, 640, 1150, P.g1, 0.55 * lies, { flat: 0.4 });
    // what hangs above throws its shadow on it: only now there is something for a shadow to fall on
    for (const { x, w, y } of TOWNS.slice(3)) form(ctx, (q) => q.ellipse(x - (1420 - x) * 0.16, 800 + (y - 560) * 1.6, w * 0.62, w * 0.085, 0, 0, 7), rgba('#6b3a3c', 0.42 * lies));
  }
  hangingLand(ctx, C, TOWNS, { t, sway: 1.15 - 0.6 * rise, thick: 4, drop: (item) => 7 * ring(t - land - 0.05, 1.6, 2.4) * (item.w / 300) });
  C.draw(ctx);
  // your board swings on its two threads, until you step off it
  const step = lin(land + 0.42, land + 1.0, t);
  const swing = (1 - 0.35 * lin(come, land, t)) * 0.03 * Math.sin(t * 2.1) + 0.05 * ring(t - land - 0.9, 1.1, 1.2);
  const up = 26 * xo(lin(land + 0.95, land + 1.5, t));
  const [bx, by] = [PERCH.x + 260 * swing, PERCH.y - up];
  for (const side of [-1, 1]) thread(ctx, C.at(side < 0 ? 0.33 : 0.41), [bx + side * PERCH.w * 0.42, by + side * PERCH.w * 0.42 * swing], { thick: 4 });
  const floorY = LAND.Y(0, 0);
  const lies = lin(land - 0.35, land, t);
  if (lies > 0) form(ctx, (q) => q.ellipse(PERCH.x - 40, floorY + 12, 150, 17, 0, 0, 7), rgba('#6b3a3c', 0.5 * lies));
  placed(ctx, bx, by, 1, swing, (c) => stamp(c, 'my little board', 230, 40, (q) => {
    form(q, [[14, 0], [216, 0], [228, 15], [2, 15]], TONE.plank[1], sh(0, 0, 200, 30, TONE.plank[0], 0.6));
    form(q, rect(2, 15, 226, 17), TONE.plank[0], sh(0, 40, 0, 16, TONE.plank[2], 0.95));
  }, -115, -10));
  const down = s2(lin(0.45, 1, step));
  const over = s2(step);
  const px = bx + 92 * over;
  const py = mix(by, floorY + 16, down) - 16 * Math.sin(Math.PI * lin(0, 0.6, step));
  if (t > land) castShadow(ctx, S, (px - 960) / LAND.k(0), -0.1, { light: [(1420 - 960) / LAND.k(0), 5, 9], col: '#6b3a3c', a: 0.8 * down });
  personF(ctx, px, py, YOU_H * 1.12, { t, back: 1, ph: 0.5 * step, amp: Math.sin(Math.PI * step) * 0.8, lean: -900 * swing * (1 - over), arms: step > 0 ? 'down' : 'down', nod: mix(-0.3, 0.5, s2(lin(land + 1, land + 1.5, t))), look2: 0, l: 0.4, r: 1 });
  // dust along the edges when the boards knock into place
  const random = chances(91, 60);
  if (held > 0 && held < 1.2) for (let i = 0; i < 30; i++) {
    const age = held / 1.2;
    const x = 960 + (random[i] - 0.5) * 2100;
    const y = 780 + 300 * random[i + 30];
    form(ctx, (q) => q.ellipse(x, y - 60 * xo(age), 26 + 80 * age, 9 + 24 * age, 0, 0, 7), rgba(DAY.white, 0.26 * (1 - age) ** 1.5));
  }
  ctx.restore();
}
/** The board of the floor you stand on, on the screen, for the way into your flat */
export const myPlank = () => { const S = LAND; const x = (PERCH.x + 92 - 960) / S.k(0); return [S.pt(x - 1.5, 0, 1.4), S.pt(x + 1.9, 0, 1.4), S.pt(x + 1.9, 0, -1.9), S.pt(x - 1.5, 0, -1.9)]; };

// ── 2.35, 2.36 · from its edge ──
const SLAB = { under: 9, thick: 0.95 };
const [EVERY, ROWS, RADIUS] = [3.4, 17, 0.62];
/** One pillar: paychecks rolled up one on top of the other. 200 × 1500, lit from the back right */
const rolledArt = (far) => (c) => {
  const tone = (near, away) => mixHex(near, away, far);
  for (let i = 0; i < 5; i++) {
    const y = i * 300;
    form(c, rect(10, y, 180, 300), tone('#c9a590', '#f6cdb0'), sh(204, 0, 122, 0, tone('#fff3cc', '#fff0d8'), 0.98), sh(-6, 0, 128, 0, tone('#3f3478', '#dca8ac'), 0.98), sh(0, y - 4, 0, y + 60, tone('#33285c', '#dca8ac'), 0.6));
    if (far < 0.5) {
      c.strokeStyle = rgba('#4a3a7a', 0.55); c.lineWidth = 4;
      c.strokeRect(34, y + 60, 118, 200);
      type(c, 'PAY TO', 44, y + 98, { size: 26, font: 'sans', weight: 700, sp: 1, color: rgba('#33285c', 0.8) });
      type(c, '$', 52, y + 200, { size: 92, color: rgba('#33285c', 0.72) });
      c.fillStyle = rgba('#33285c', 0.42);
      for (const [x, w, dy] of [[44, 98, 120], [96, 46, 150], [96, 46, 172], [44, 98, 226]]) c.fillRect(x, y + dy, w, 6);
      c.lineWidth = 5; c.strokeStyle = rgba('#8a5230', 0.7); // the free edge of the sheet
      c.beginPath(); c.moveTo(168 - (i % 3) * 5, y + 6); c.lineTo(164 - (i % 2) * 7, y + 298); c.stroke();
    }
    form(c, (q) => q.ellipse(100, y + 6, 92, 13, 0, 0, 7), tone('#e0bf9c', '#ffe2c6'), sh(200, y, 100, y, tone('#fffbe8', '#fff3e0'), 0.9), sh(0, y, 120, y, tone('#4b3a80', '#dca8ac'), 0.85));
  }
};
const dawn = () => memo('129 under the floor', () => plate(W + 200, H + 100, (x, y) => 0.1 + 0.95 * Math.exp(-((Math.hypot((x - 1290) * 0.62, y - 640) / 430) ** 1.35)), [[0, '#5a68ac'], [0.3, '#a596c4'], [0.58, '#eab09a'], [0.82, '#ffd9ae'], [1, '#fff3dc']], { grain: 0.24, seed: 135 }));
/** Mist between two rows, from the ground (y0) up to y1. A plain gradient: the pillars bring the grain */
const mist = (ctx, y0, y1) => {
  const fog = ctx.createLinearGradient(0, y0, 0, y1);
  [0.5, 0.34, 0.12, 0].forEach((a, i) => fog.addColorStop(i / 3, rgba('#ffdcbc', a)));
  ctx.fillStyle = fog;
  ctx.fillRect(-20, y1, W + 40, y0 - y1 + 6);
};
/** The camera: it starts with its nose at one pillar, falls back until you see them all, and at the end goes up to the edge */
const EDGE = (t, s) => {
  const [holds, paper] = [s.w('holds'), s.r('2.36')];
  const [far, x, h, yh] = glide(t, [
    [s.a - 0.55, [Math.log(1.9), 0.35, 5.4, 540]], [s.a + 0.1, [Math.log(3.4), 0.1, 5.2, 545]], [s.w('plan') + 0.1, [Math.log(16), -2.9, 4.4, 655]], [holds + 0.75, [Math.log(17.6), -2.2, 4.4, 660]],
    [paper + 0.28, [Math.log(8.2), 1.2, 8.7, 560]], [s.b + 1, [Math.log(7.2), 1.6, 8.75, 560]],
  ]);
  return stage({ x, h, d: Math.exp(far), yh, f: 1450 });
};
/** What stands on the floor: far too small to see that it stands on paper */
const LIFE = [['houses', -17, 5.2], ['block', -10.4, 5.4], ['street', -4.4, 4.8], ['home', 2.2, 4.4], ['houses', 8.4, 4.6], ['town', 14.4, 5.4], ['doctor', 20.4, 4.4]];
/** A stack of sheets: the edge of the floor from close by, 2400 × 300 */
const sheetsArt = (c) => {
  const random = chances(236, 900);
  form(c, rect(0, 0, 2400, 300), '#c98f4a');
  for (let i = 0; i < 24; i++) {
    const y = i * 12.6;
    const line = Array.from({ length: 31 }, (_, n) => [n * 80, y + 5 * (random[(i * 31 + n) % 900] - 0.5)]);
    form(c, [...line, [2400, y + 15], [0, y + 15]], ['#f3e2b8', '#e6bf74', '#fbeecb', '#dba850'][i % 4], sh(0, y + 14, 0, y + 3, '#8a4f4c', 0.55));
  }
};
export function edgeShot(ctx, t, s) {
  const S = EDGE(t, s);
  const near = s2(lin(s.r('2.36') - 0.35, s.r('2.36') + 0.3, t));
  ctx.drawImage(dawn(), -100, -50 + (S.yh - 590) * 0.6);
  const sunX = W / 2 + 20; // in the vanishing point, between two rows
  // the ground far below, in morning mist
  const ground = (z) => S.Y(0, z);
  form(ctx, rect(-20, ground(90), W + 40, H + 400), '#c9a0ac', sh(0, ground(90), 0, ground(12), '#ffe6c4', 0.95), sh(0, ground(-6) + 200, 0, ground(6), '#5a5298', 0.85));
  // the underside: boards that run away from us
  const under = SLAB.under;
  const back = ROWS * EVERY + 6;
  const front = Math.max(-0.5, 0.4 - S.d);
  const [hx0, hx1] = [-60, 66];
  form(ctx, [S.pt(hx0, under, front), S.pt(hx1, under, front), S.pt(hx1, under, back), S.pt(hx0, under, back)], '#a8684c', sh(0, S.Y(under, back), 0, S.Y(under, 6), '#ffd9a4', 0.95), sh(0, S.Y(under, front), 0, S.Y(under, 7), '#5a3468', 0.7));
  for (let i = -34; i < 38; i++) { const x = i * 1.7; form(ctx, [S.pt(x, under, front), S.pt(x + 0.09, under, front), S.pt(x + 0.09, under, back), S.pt(x, under, back)], rgba('#4b2a5a', 0.5)); }
  halo(ctx, sunX, S.yh - 20, 520, '#ffe9c4', 0.95);
  halo(ctx, sunX, S.yh - 20, 190, '#fffdf0', 0.9);
  // thousands of pillars, from the back to the front
  for (let row = ROWS; row >= 0; row--) {
    const z = row * EVERY + 0.4;
    if (z + S.d < 0.7) continue;
    const k = S.k(z);
    const haze = row > 9 ? 1 : row > 6 ? 0.88 : row > 4 ? 0.74 : row > 2 ? 0.58 : row > 1 ? 0.42 : row > 0 ? 0.24 : 0;
    const [foot, head] = [ground(z), S.Y(under, z)];
    const size = (2 * RADIUS * k) / 180;
    const from = Math.ceil((S.x - (960 / k) - 1) / EVERY);
    const to = Math.floor((S.x + (960 / k) + 1) / EVERY);
    for (let i = from; i <= to; i++) {
      const x = S.X(i * EVERY, z);
      const away = (x - sunX) / 960;
      if (row < 9) form(ctx, [[x - RADIUS * k, foot], [x + RADIUS * k, foot], [x + RADIUS * k + away * 4.4 * k, foot + 0.34 * S.h * k * 0.5], [x - RADIUS * k + away * 4.4 * k - 0.2 * k, foot + 0.34 * S.h * k * 0.5]], rgba('#4b3a88', 0.34 * (1 - haze)));
      ctx.save();
      ctx.beginPath(); ctx.rect(x - 2 * RADIUS * k, head, 4 * RADIUS * k, foot - head); ctx.clip();
      const tall = 1500 * size;
      for (let y = foot - tall; y > head - tall; y -= tall) if (y < H && y + tall > 0) stamp(ctx, `rolled ${haze}`, 200, 1500, rolledArt(haze), x - 100 * size, y, size, row === 0 ? 1.5 : undefined);
      if (haze < 1) form(ctx, rect(x - RADIUS * k * 1.2, head, RADIUS * k * 2.4, 0.8 * k), null, sh(0, head, 0, head + 0.75 * k, '#5a3468', 0.7 * (1 - haze)));
      ctx.restore();
    }
    if (row > 0 && row < 12 && row % 2) mist(ctx, ground(z), S.Y(5, z));
  }
  // light falls through between them
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 7; i++) { const a = 0.35 + i * 0.4 + 0.03 * Math.sin(t * 0.7 + i); form(ctx, [[sunX, S.yh], [sunX + Math.cos(a) * 2200, S.yh + Math.sin(a) * 1500], [sunX + Math.cos(a + 0.13) * 2200, S.yh + Math.sin(a + 0.13) * 1500]], null, sh(sunX, S.yh, sunX + Math.cos(a) * 1000, S.yh + Math.sin(a) * 800, '#ffd9a4', 0.24 * (1 - near), 1.2)); }
  ctx.restore();
  // the floor itself: its edge, and the land on it
  const k = S.k(0);
  const [top, bottom] = [S.Y(under + SLAB.thick, -0.4), S.Y(under, -0.4)];
  if (bottom > -40) {
    for (const [i, [kind, x, w]] of LIFE.entries()) { const px = S.X(x, 1.6); const size = w * S.k(1.6); if (px > -size && px < W + size) clod(ctx, px, S.Y(under + SLAB.thick, 1.6) + 0.02 * k, size, { kind, ground: false, seed: i + 1, den: 1 }); }
    for (let i = 0; i < 9; i++) { // people walk about up there
      const x = -13 + i * 3.7 + 0.5 * (t - s.a) * (i % 2 ? 1 : -1);
      const px = S.X(x, 0.4);
      if (px > -100 && px < W + 100) personF(ctx, px, S.Y(under + SLAB.thick, 0.4), 1.05 * S.k(0.4), { t: t + i, look: i === 4 ? undefined : crowd(i + 3).look, hair: i === 4 ? 'short' : crowd(i).hair, ph: (t - s.a) * 0.8 + i * 0.3, amp: 0.7, turn: i % 2 ? 0.9 : -0.9 });
    }
    const [x0, x1] = [S.X(hx0, 0), S.X(hx1, 0)];
    form(ctx, rect(Math.max(-40, x0), top, Math.min(W + 80, x1 - x0), bottom - top), '#e0a94c', sh(0, top - 4, 0, top + (bottom - top) * 0.5, '#fff0b8', 0.95), sh(0, bottom, 0, top + (bottom - top) * 0.45, '#8a4f4c', 0.75));
    for (let i = -30; i < 34; i++) { const x = S.X(i * 1.7, -0.4); if (x > -20 && x < W + 20) form(ctx, rect(x, top, Math.max(1.5, 0.03 * k), bottom - top), rgba('#5a2f3c', 0.55)); }
    if (near > 0) { // sheet on sheet
      ctx.save();
      ctx.globalAlpha *= near;
      const size = (bottom - top) / 300;
      const start = S.X(0, -0.4);
      for (let i = -2; i < 3; i++) stamp(ctx, 'sheets of the floor', 2400, 300, sheetsArt, start + i * 2400 * size, top, size, 1);
      form(ctx, rect(-20, top, W + 40, bottom - top), null, sh(0, bottom + 10, 0, top + (bottom - top) * 0.4, '#8a4f4c', 0.6), sh(0, top - 10, 0, top + 60, '#fff8dc', 0.6));
      ctx.restore();
      // corners of single sheets lift in the wind
      for (let i = 0; i < 7; i++) {
        const [x, y] = [S.X([-4.6, -3.3, -2.2, 4.6, 5.6, 6.7, 7.6][i], -0.4), mix(top, bottom, 0.16 + 0.13 * ((i * 3) % 6))];
        const lift = near * (26 + 16 * Math.sin(t * 2.6 + i * 1.9));
        form(ctx, [[x, y], [x + 190, y + 2], [x + 214, y + lift], [x + 120, y + lift * 0.5]], '#fff6dc', sh(x, y, x + 150, y + 16, '#b9784e', 0.6));
      }
    }
    words(ctx, t, [{ w: 'ON', t: s.w('paper', 0) - 0.3 }, { w: 'PAPER', t: s.w('paper', 0) - 0.05 }], 960, mix(top, bottom, 0.77), { size: 0.76 * (bottom - top), align: 'center', color: INK });
  }
}
