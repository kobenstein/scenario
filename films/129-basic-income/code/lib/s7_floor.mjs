// Claude's short version on the golden floor (7.42), read from above like the poster in Geneva. Then the camera goes down to eye level: seam to S.01, vanishing point 960/420.
import { form, H, halo, lin, mix, personF, rgba, s2, sh, stage, STRIDE, W, widthOf } from '../../../../bausatz/index.mjs';
import { DUSK, EVENING, ground, settle } from './s7_parts.mjs';
import { floorEye, glassDoor, WHO } from './signs.mjs';
import { floorWords } from './s2_parts.mjs';
import { nightfall, rect } from './s4_parts.mjs';

const F = 1800;
const INK = '#2c1a3c';
const LEFT = -9;
/** The four lines: [first word, last word, how each word is written, z of the near edge in metres, height, how far it is stretched into the depth] */
const LINES = [
  ['Pay everyone', 'first', ['“PAY', 'EVERYONE', 'FIRST'], 4.3, 2.05, 1.32],
  ['and settle', 'later', ['AND', 'SETTLE', 'UP', 'LATER,'], 1.35, 2.0, 1.3],
  ['so the money', 'there', ['SO', 'THE', 'MONEY', 'IS', 'ALREADY', 'THERE'], -1.3, 1.5, 1.5],
  ['on the day', 'gone', ['ON', 'THE', 'DAY', 'THE', 'JOB', 'IS', 'GONE.”'], -3.65, 1.44, 1.46],
];
const DOOR = [11.2, 4.4];
const STAND = [8.4, -3.2];
/** From steeply above (0) to the eyes of somebody who stands there (1). At 1 the vanishing point is 960/420 and whoever stands at STAND is 370 px tall with the feet at 759 px. */
export function floorCam(down, x = 0) {
  const [h, d] = [Math.exp(mix(Math.log(22), Math.log(1.6), down)), mix(22, 8.5 - STAND[1], down)];
  return stage({ x, h, d, f: F, yh: mix(545, 758.8, down) - (h * F) / (d + STAND[1] * down) });
}
const downAt = (t, s) => s2(lin(s.w('gone') + 0.6, s.r('S.01') + 0.1, t));
export function floorShot(ctx, t, s) {
  const down = downAt(t, s);
  const drift = lin(s.a - 0.8, s.w('gone') + 0.45, t);
  const S = floorCam(down, mix(mix(-0.7, 0.35, drift), STAND[0], s2(lin(0.12, 0.92, down))));
  // the far end of the world: dusk
  if (down > 0.1) { form(ctx, rect(0, 0, W, H), '#8a5a6c'); ctx.drawImage(ground('last light', W, 700, [[960, 640, 520, 2.6, 0.75]], { seed: 799, stops: EVENING }), 0, S.yh - 640); }
  const there = s.w('already');
  const lit = settle(there - 0.1, there + 0.7, t);
  floorEye(ctx, S, { x0: mix(-20, -30, down), x1: mix(26, 48, down), z0: -9, z1: mix(26, 60, down), plank: 1.0, long: 7.2, light: [mix(mix(-1, 4, lit), STAND[0], down), mix(mix(1.5, 0.5, lit), STAND[1], down), mix(mix(13, 15, lit), 9, down)], tones: ['#6a3f3a', '#c4852f', '#f6cf74'], seed: 3, fog: '#b87078' });
  // the four lines, word for word
  const fades = 1 - lin(0.72, 1, down);
  for (const [from, to, said, z, size, long] of LINES) {
    const list = s.T.GW(from, to, s.a - 0.3);
    const style = { size: 200, font: 'serif', weight: 600, sp: 0 };
    const text = said.join(' ');
    const total = widthOf(ctx, text, style) + 20;
    let share = 0;
    list.forEach(({ s: start }, i) => {
      const begins = i ? widthOf(ctx, `${said.slice(0, i).join(' ')} `, style) : 0;
      const ends = widthOf(ctx, said.slice(0, i + 1).join(' '), style) + 2;
      const u = lin(start - 0.14, start + 0.2, t);
      if (u > 0) share = Math.max(share, mix(begins, ends, s2(u)) / total);
    });
    floorWords(ctx, S, text, LEFT, z, size, { color: INK, share, long, a: 0.94 * fades });
  }
  const name = lin(s.w('settle') - 0.1, s.w('settle') + 0.4, t);
  if (name > 0) floorWords(ctx, S, 'CLAUDE', LEFT + 14.4, 4.5, 1.0, { color: INK, font: 'sans', sp: 12, share: name, long: 1.3, a: 0.85 * fades });
  // the door in the light, and somebody who steps out of it onto the floor
  const [dx, dz] = DOOR;
  const open = settle(there - 0.35, there + 0.15, t);
  const [px, py] = [S.X(dx, dz), S.Y(0, dz)];
  const tall = 4.1 * S.k(dz);
  const seen = settle(s.w('money') - 0.3, s.w('money') + 0.2, t);
  if (seen > 0) {
    ctx.save();
    ctx.globalAlpha *= seen * (1 - lin(0.6, 0.8, down));
    form(ctx, [[dx - 1.6, dz], [dx + 1.6, dz], [dx + 0.4, dz - 6.4 * (0.35 + 0.65 * open)], [dx - 5.2, dz - 6.4 * (0.35 + 0.65 * open)]].map(([x, z]) => S.pt(x, 0, z)), null, sh(px, py, S.X(dx - 2.4, dz - 6), S.Y(0, dz - 6), '#fff6d8', 0.75 * (0.3 + 0.7 * open)));
    halo(ctx, px, py - tall * 0.45, tall * 1.3, '#fff0c4', 0.45 * open);
    ctx.translate(px, 0); // it folds up into the light it came from
    ctx.scale(1 - s2(lin(0.3, 0.78, down)), 1);
    ctx.translate(-px, 0);
    if (down < 0.78) glassDoor(ctx, px, py, tall, { open, lamp: open > 0.2 ? 'yes' : 'off', flash: Math.max(0, open - 0.5) * (1 - lin(there + 0.3, there + 1, t)), reader: false, through: (c) => form(c, rect(0, 0, 800, 840), '#f0c070', sh(400, 840, 400, 100, '#fff8dc', 0.9)) });
    ctx.restore();
  }
  const go = s2(lin(there - 0.05, s.w('gone') + 0.2, t));
  const comes = lin(there - 0.2, there, t);
  if (comes > 0) {
    const [x, z] = [mix(dx - 0.1, STAND[0], go), mix(dz - 0.15, STAND[1], go)];
    const h = mix(2.7, 1.75, down) * S.k(z);
    const walked = Math.hypot(x - dx, z - dz) / 1.7;
    const amp = Math.min(1, 5 * go, 5 * (1 - go));
    const [fx, fy] = [S.X(x, z), S.Y(0, z)];
    const tip = [fx - mix(0.95, 1.5, down) * h, fy + mix(0.6, 0.2, down) * h];
    form(ctx, (c) => { c.moveTo(fx - 0.09 * h, fy); c.lineTo(fx + 0.1 * h, fy); c.lineTo(tip[0] + 0.12 * h, tip[1]); c.quadraticCurveTo(tip[0] - 0.05 * h, tip[1] + 0.09 * h, tip[0] - 0.12 * h, tip[1] - 0.02 * h); c.closePath(); }, rgba('#3a1a34', 0.5));
    personF(ctx, fx, fy, h, { t, look: WHO.you.look, ph: walked / STRIDE, amp, turn: -0.35 * (1 - go), nod: 0.2 * go, l: 0.5, r: 1, shade: 0.6 });
  }
  nightfall(ctx, 960, 520, 1450, 0.42 * (1 - 0.7 * down), '#1a0f2c');
}
/** Both pictures show the same floor by now: the evening light gives way to the morning, but only once you stand in the same place in both, else your head is there twice */
export const toMorning = { k: 'fn', lead: 0.45, dur: 0.75, fn(ctx, u, before, after) { if (u < 1) before(ctx); const dawn = lin(0.5, 1, u); if (dawn <= 0) return; ctx.save(); ctx.globalAlpha *= s2(dawn); after(ctx); ctx.restore(); } };
