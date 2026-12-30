// S.06: three tall pictures in the same golden light, the proof that counts: a road you see at night, a winter you get through, a suitcase you lift.
import { blob, clamp, form, halo, mix, s2 } from '../../../../bausatz/index.mjs';
import { box, boxPts } from './c_kit.mjs';
import { blot, chance, dusk, faded, frameOf, lineOf, page, suitcase } from './f_kit.mjs';
import { perspective, road, onRoad } from './road.mjs';
import { body, fade, you } from './signs.mjs';

const [TOP, HIGH, WIDE] = [84, 830, 520];
export const PANELS = [96, 700, 1304].map((x) => ({ x, y: TOP, w: WIDE, h: HIGH }));
export const frameLine = (i) => boxPts(PANELS[i].x, TOP, WIDE, HIGH);

/** The road at night from the driver's seat of life: every line of it is clear */
function nightRoad(ctx, t) {
  page(ctx, 'three road', (c) => {
    dusk(c, 372, 470, 520, [[0, '#141338'], [0.35, '#2a2566'], [0.65, '#6a4a8a'], [0.86, '#d08a84'], [1, '#ffd8a0']], { flat: 0.8, base: 0.04 });
    for (const [x, y, r] of chance(661, 60).reduce((list, _, i, all) => (i % 3 ? list : [...list, [96 + all[i] * 520, 90 + all[i + 1] * 330, 1 + all[i + 2] * 2]]), [])) form(c, (q) => q.arc(x, y, r, 0, 7), '#ffeccb');
    form(c, (q) => q.arc(500, 210, 44, 0, 7), '#ffe9ba', fade(460, 170, 520, 240, '#fffdf0', 0.9), fade(550, 260, 500, 210, '#d9a878', 0.7));
    body(c, (q) => blob(q, [[60, 470, 1], [200, 410], [330, 470], [470, 400], [660, 462, 1], [660, 960, 1], [60, 960, 1]]), '#33296c', fade(380, 420, 200, 640, '#c07f8c', 0.5));
    body(c, (q) => blob(q, [[60, 545, 1], [240, 512], [420, 530], [660, 500, 1], [660, 960, 1], [60, 960, 1]]), '#251f58', fade(380, 510, 300, 760, '#8a5a8a', 0.6));
  });
  const spine = perspective({ x: 330, y: 930, half: 250 }, { x: 398, y: 512, half: 5 }, [[0.62, -64], [0.3, 90]]);
  road(ctx, spine, { tone: '#7a659c', lit: '#ffdf9c', side: 1, go: -t * 0.55 });
  for (const side of [-1, 1]) for (let i = 0; i < 9; i++) { // reflectors on both sides, they come towards us
    const u = (((i + t * 0.55) % 9) / 9) ** 0.8;
    const [x, y, half] = onRoad(spine, u, side * 1.18);
    form(ctx, box(x - half * 0.035, y - half * 0.5, half * 0.07, half * 0.5), '#e9d9c6');
    form(ctx, box(x - half * 0.035, y - half * 0.46, half * 0.07, half * 0.13), '#ffd27a');
  }
  halo(ctx, 350, 900, 420, '#ffd08a', 0.6, { flat: 0.55, grain: 0.45 });
}
/** Winter: you are home again and knock the snow off your coat. knock 0..1.. = seconds since the first knock */
function doorstep(ctx, t, knock) {
  page(ctx, 'three winter', (c) => {
    dusk(c, 1060, 470, 560, [[0, '#1d1c54'], [0.35, '#37337a'], [0.65, '#7a5a96'], [0.86, '#dd9c88'], [1, '#ffdca6']], { flat: 1.1, base: 0.06 });
    form(c, box(960, 0, 300, 860), '#54427e', fade(980, 400, 1240, 420, '#e8a68c', 0.6));
    for (let i = 0; i < 12; i++) form(c, box(960, 100 + i * 64, 300, 4), 'rgba(40,28,80,.4)');
    form(c, box(1016, 250, 190, 594), '#ffd48c', fade(1110, 860, 1110, 280, '#fff4d0', 0.85));
    frameOf(c, { x: 1016, y: 250, w: 190, h: 594 }, { wood: '#6a3f5e', across: [], thick: 20, sill: 0 });
    form(c, [[1016, 250], [1040, 268], [1040, 830], [1016, 844]], '#8a4f5e');
    form(c, box(1060, 420, 56, 4), '#c98a5c'); form(c, (q) => q.roundRect(1066, 424, 44, 74, 8), '#7a4a86'); // a coat hook in the warm hall
    body(c, (q) => blob(q, [[660, 846, 1], [820, 832], [960, 846], [1260, 838, 1], [1260, 960, 1], [660, 960, 1]]), '#b9b4e4', fade(1100, 820, 860, 930, '#ffe6b8', 0.9), fade(660, 960, 800, 850, '#5a559c', 0.7));
    body(c, (q) => blob(q, [[940, 236, 1], [1000, 196], [1110, 206], [1220, 194], [1290, 236, 1]]), '#ded9f2', fade(1100, 260, 1100, 196, '#fff', 0.5), fade(940, 240, 1010, 210, '#7a74b8', 0.6));
  });
  const beat = Math.max(0, Math.sin(knock * 7.4)) * (knock > 0 ? 1 : 0);
  blot(ctx, 880, 862, 130, 16, '#2a2460', 0.6);
  you(ctx, 876, 862, 600, { t, yaw: 0.5, age: 60, stoop: 0.12, nod: -0.4, look: 0.1, arms: { l: 'down', r: [120 - 18 * beat, 20, 520] }, l: 0.15, r: 1, top: 0.4, shade: 0.6 });
  const melt = 1 - clamp(knock / 1.1); // what still lies on her shoulders
  if (melt > 0) for (const [x, y, w] of [[830, 402, 30], [918, 404, 28], [874, 272, 26]]) faded(ctx, clamp(melt * 4), (q) => body(q, (c) => blob(c, [[x - w, y + 6], [x, y - 13 * melt], [x + w, y + 6], [x, y + 12]]), '#e4e0f6', fade(x + w, y - 20, x - w * 0.2, y, '#fff8e6', 0.8)));
  const flakes = chance(662, 120);
  for (let i = 0; i < 40; i++) { // it falls off in lumps
    const born = (i / 40) * 1.5;
    const age = knock - born;
    if (age < 0 || age > 0.9) continue;
    const [a, b, c1] = flakes.slice(i * 3, i * 3 + 3);
    const [x, y] = [800 + 160 * a + (a - 0.5) * 190 * age, 400 + 260 * b + 40 * age + 620 * age * age];
    if (y < 868) form(ctx, (c) => c.arc(x, y, 4 + 7 * c1, 0, 7), '#f3f0fb');
  }
  for (let i = 0; i < 40; i++) { const [a, b, d] = flakes.slice(i * 3, i * 3 + 3); form(ctx, (c) => c.arc(700 + ((a * 270 + 14 * Math.sin(t + i)) % 262), 84 + ((b + t * (0.1 + 0.1 * d)) % 1) * 780, 2 + 3.4 * d, 0, 7), '#ece9fb'); }
}
/** The suitcase one step above the ground. up 0..1 */
function oneStep(ctx, t, up) {
  page(ctx, 'three stairs', (c) => {
    dusk(c, 1660, 300, 640, [[0, '#1c184c'], [0.35, '#3f2f72'], [0.65, '#8f5a88'], [0.86, '#eba182'], [1, '#ffdca2']], { flat: 1, base: 0.05 });
    form(c, box(1660, 60, 120, 210), '#ffe0a0', fade(1720, 280, 1720, 60, '#fff6d8', 0.8));
    frameOf(c, { x: 1660, y: 60, w: 120, h: 210 }, { wood: '#6a4a86', across: [0.5], thick: 14, sill: 18 });
    for (let i = 0; i < 6; i++) { const [x, y] = [1470 + i * 104, 800 - i * 96]; body(c, box(x, y, 700, 500), ['#6a4c88', '#74528a'][i % 2], fade(x, y - 10, x, y + 90, '#ffd69c', 0.85), fade(x - 10, y + 60, x + 60, y + 70, '#2f2562', 0.7)); }
    form(c, box(1290, 896, 220, 60), '#4a3878', fade(1500, 880, 1400, 950, '#d99a8c', 0.5));
  });
  const e = s2(up);
  const hand = [mix(1462, 1500, e), mix(676, 578, e)];
  blot(ctx, 1396, 898, 92, 12, '#1d1a4c', 0.7);
  if (up > 0.4) blot(ctx, 1524, 800, 70, 9, '#2a1c50', 0.4 * e);
  you(ctx, 1392, 898, 610, { t, yaw: 1, age: 60, stoop: 0.16 + 0.1 * (1 - e), lean: 16 * Math.sin(Math.PI * up), nod: 0.2, arms: { l: 'down', r: [((hand[0] - 1392) / 610) * 1000, -40, ((898 - hand[1]) / 610) * 1000 + 20] }, l: 0.1, r: 1, top: 0.8, shade: 0.6 });
  suitcase(ctx, hand[0] + 24, hand[1] + 214, 200, { handle: 0, rot: 0.05 * Math.sin(t * 2.6) * e, lit: 1, side: 1 });
}
/** lit(i) 0..1 = picture i has its light · knock = seconds since the first knock · up 0..1 = the suitcase stands a step higher · parts: which panels are drawn, off(i) = how far panel i has gone up */
export function threeProofs(ctx, t, { lit, knock, up, framed = true, wall = 1, off = () => 0 }) {
  faded(ctx, wall, (q) => page(q, 'three wall', (c) => dusk(c, 960, 500, 1300, [[0, '#120f33'], [0.5, '#221a4c'], [1, '#3a2a5e']], { flat: 0.7, base: 0.1 })));
  PANELS.forEach(({ x, y, w, h }, i) => {
    ctx.save();
    ctx.translate(0, off(i));
    const on = lit(i);
    halo(ctx, x + w / 2, y + h / 2, 640, '#d08a3a', 0.4 * on, { flat: 1.3, grain: 0.45 });
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.translate(x + w / 2, y + h / 2);
    ctx.scale(1.05 - 0.05 * on, 1.05 - 0.05 * on);
    ctx.translate(-x - w / 2, -y - h / 2);
    [() => nightRoad(ctx, t), () => doorstep(ctx, t, knock), () => oneStep(ctx, t, up)][i]();
    if (on < 1) { ctx.globalAlpha *= 0.58 * (1 - on); ctx.fillStyle = '#171240'; ctx.fillRect(x - 60, y - 60, w + 120, h + 120); }
    ctx.restore();
    if (framed) goldFrame(ctx, frameLine(i));
    ctx.restore();
  });
}
/** A frame as thick as a fibre */
export const goldFrame = (ctx, line, a = 1) => lineOf(ctx, [...line, line[0], line[1]], [[20, '#6a3a34', a], [15, '#d9963c', a], [5, '#ffeeb0', a]]);
