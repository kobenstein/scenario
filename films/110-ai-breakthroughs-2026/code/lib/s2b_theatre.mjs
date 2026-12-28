// Row 2.56: from inside, close to the swing door of an operating room. In its round window the cyan line waits outside. Your hand lies on the handle and does not push yet.
// Ad break 4 follows with a hard cut: the window, middle (960, 330), radius 190, becomes the round lamp of 2.57.
import {
  circlePts, flatLook, form, H, halo, limb, lin, memo, mix, osc, plate, q4, rrPts, s2, sh, W,
} from '../../../../bausatz/index.mjs';
import { mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { line } from './line.mjs';
import { WHO } from './look.mjs';
import { HOLLOW, hollowNow, lookInto } from './s2b_chip.mjs';
import { box, gloom, handArm, heard, inside, mid, page, placed, spreading, through, way } from './s2b_parts.mjs';

export const WINDOW = [960, 330, 190];
const times = (s) => { const a = heard(s, '2.56'); return { start: s.r('2.56') - 0.5, machine: a('machine'), room: a('operating room'), e: s.T.MR(4) }; };
const steel = () => memo('2b door steel', () => plate(W / 2, H / 2, (x, y) => 0.24 + 0.72 * Math.exp(-(((x - 520) / 420) ** 2 + ((y - 20) / 330) ** 2)), [[0, '#4d6f70'], [0.4, '#86aca4'], [0.75, '#c5ddd0'], [1, '#f6fff4']], { grain: 0.28, seed: 256 }));
/** The camera draws back a hair, and in the last frame the window is exactly 190 px */
const PUSH = (t, m) => mix(1.13, 1, lin(m.start, m.e, t));
const HANDLE = { x: 1296, top: 470, low: 838 };

function behindTheGlass(ctx, t, m) {
  const [x, y, r] = WINDOW;
  form(ctx, box(x - r, y - r, 2 * r, 2 * r), '#0b1a2e');
  // the corridor out there, dark, with one lamp far away
  form(ctx, [[x - r, y + r], [x + r, y + r], [x + 40, y + 34], [x - 40, y + 34]], '#12304a', sh(x, y + 30, x, y + r, '#2f6a86', 0.6));
  form(ctx, [[x - r, y - r], [x + r, y - r], [x + 40, y - 40], [x - 40, y - 40]], '#0f2740');
  form(ctx, box(x - 40, y - 40, 80, 74), '#183c58');
  form(ctx, box(x - 16, y - 74, 32, 8), '#9fd0d8');
  // it waits: hardly moves, trembles a little when it hears its name
  const eager = s2(lin(m.machine - 0.1, m.machine + 0.3, t));
  const sag = 9 * osc(t, 1, 0, 2.1);
  const wide = 104 + 14 * eager;
  const points = Array.from({ length: 25 }, (_, i) => { const u = i / 24; return [x - wide + 2 * wide * u, y + 6 + sag * 4 * u * (1 - u) - 6 * eager * Math.sin(u * 3.14)]; });
  line(ctx, points, { t, w: 8, a: 1, glow: 0.8 + 0.4 * eager, alive: 1, shiver: 0.8 * eager });
}
/** window: 0 = without what lies behind the glass */
export function theatreDoor(ctx, t, s) {
  const [x, y] = WINDOW;
  placed(ctx, (c) => door(c, t, s), PUSH(t, times(s)), [x, y], [x, y]);
  gloom(ctx, 1040, 330, { near: 560, far: 1400, a: 0.62, tone: '#30505c' });
}
function door(ctx, t, s) {
  const m = times(s);
  const [x, y, r] = WINDOW;
  ctx.drawImage(steel(), -20, -20, W + 40, H + 40);
  // the gap to the other wing on the left, its rubber, a plate against kicks at the foot
  form(ctx, box(-80, -80, 380, H + 160), '#6d918c', sh(-80, 0, 300, 0, '#2f4d54', 0.7), sh(120, -80, 160, 620, '#d9efe0', 0.55));
  form(ctx, box(292, -80, 26, H + 160), '#1c3038', sh(320, 0, 296, 0, '#a9c9c0', 0.5));
  form(ctx, box(318, 930, W, 240), '#8fa9a6', sh(960, 925, 960, 1010, '#eefaf0', 0.7), sh(1900, 0, 1200, 0, '#42605f', 0.6));
  form(ctx, box(318, 924, W, 7), 'rgba(28,48,56,0.55)');
  for (const px of [372, 1040, 1700]) form(ctx, circlePts(px, 962, 9, 18), '#4a6663', sh(px - 8, 954, px + 4, 964, '#ffffff', 0.8));
  // the round window: ring, screws, what waits outside, a shine on the glass
  form(ctx, circlePts(x - 6, y + 20, r + 50, 90), 'rgba(28,52,58,0.4)');
  form(ctx, circlePts(x, y, r + 40, 96), '#a9bfbc', sh(x, y - r - 40, x, y + 60, '#ffffff', 0.85), sh(x, y + r + 40, x, y, '#45615f', 0.8));
  form(ctx, circlePts(x, y, r + 8, 96), '#24383f');
  for (let i = 0; i < 8; i++) { const a = i * 0.7854 + 0.39; const [px, py] = [x + (r + 24) * Math.cos(a), y + (r + 24) * Math.sin(a)]; form(ctx, circlePts(px, py, 8, 16), '#5f7b78', sh(px, py - 9, px, py + 3, '#ffffff', 0.8)); }
  inside(ctx, circlePts(x, y, r, 96), (c) => {
    behindTheGlass(c, t, m);
    form(c, [[x - 150, y - r], [x - 60, y - r], [x - 190, y + r], [x - 280, y + r]], 'rgba(214,244,236,0.13)');
    form(c, [[x - 30, y - r], [x, y - r], [x - 130, y + r], [x - 160, y + r]], 'rgba(214,244,236,0.1)');
  });
  // the handle: a steel tube on two feet, and the shadows of tube and arm on the door, the lamp hangs above and behind us
  const { x: hx, top, low } = HANDLE;
  form(ctx, limb([[hx - 34, top + 52], [hx - 34, low + 56]], [24, 24], 30), 'rgba(24,48,54,0.4)');
  // your arm, huge, from the right. It rests, the fingers close a little when the word operating room falls
  const breath = 3 * osc(t, 1, 0, 1.7);
  const tight = s2(lin(m.room - 0.1, m.room + 0.4, t));
  const comes = q4(lin(m.start + 0.1, m.start + 1.0, t));
  const palm = [mix(2100, hx + 72, comes), mix(900, 650, comes) + breath];
  const shoulder = [mix(3300, 2600, comes), 1560 + breath];
  const elbow = [mix(2900, 2130, comes), 1230 + breath];
  // open while it comes, then the fingers close round the tube and disappear behind it
  const closes = s2(lin(m.start + 0.55, m.start + 1.0, t));
  const options = { pose: mixPose(POSE.reach, POSE.grip, closes * (0.86 + 0.14 * tight)), side: 'right', yaw: 168, pitch: 0, roll: -84, l: 1, r: 0.1, top: 0.9, shade: 0.9, sleeve: 60 };
  if (comes > 0) { ctx.save(); ctx.globalAlpha *= 0.36; handArm(ctx, flatLook('#183036'), [shoulder[0] - 60, shoulder[1] + 130], [elbow[0] - 60, elbow[1] + 130], [palm[0] - 44, palm[1] + 104], 230, 550, options); ctx.restore(); }
  for (const py of [top + 34, low - 34]) form(ctx, rrPts(hx - 40, py - 26, 80, 52, 22, 40), '#8ba5a2', sh(hx, py - 30, hx, py + 20, '#ffffff', 0.8));
  const tube = (c) => form(c, limb([[hx, top], [hx, low]], [25, 25], 34), '#b9cdca', sh(hx - 27, 0, hx - 4, 0, '#ffffff', 0.9), sh(hx + 27, 0, hx + 2, 0, '#48625f', 0.85));
  if (comes > 0) handArm(ctx, WHO.you.look, shoulder, elbow, palm, 230, 550, { ...options, t, holding: tube }); // fingertips behind the tube, knuckles before it
  else tube(ctx);
  halo(ctx, 1000, -160, 900, '#f4fff0', 0.35, { flat: 0.6, grain: 0.2 });
}
/** The hollow in the velvet is as dark as the window. It becomes round and moves up, and out of its rim the door spreads over the velvet */
export const hollowToWindow = way(0.5, 1.15, (ctx, u, { t, s, next }) => {
  const e = q4(lin(0, 0.92, u));
  const [x, y, r] = WINDOW;
  const old = hollowNow();
  const at = mid(HOLLOW, [x, y], e);
  placed(ctx, (c) => lookInto(c, t, s), 1 + 0.25 * e, HOLLOW, at);
  // each point of the outline goes to the circle at its own angle
  const wide = r * PUSH(t, times(next));
  const round = old.map(([px, py]) => { const a = Math.atan2((py - HOLLOW[1]) / 0.72, px - 960); return [at[0] + wide * Math.cos(a), at[1] + wide * Math.sin(a)]; });
  const shape = old.map(([px, py], i) => mid([px, py - HOLLOW[1] + at[1]], round[i], s2(lin(0, 0.4, u))));
  const opens = q4(lin(0.38, 0.97, u));
  const picture = page(1, (c) => placed(c, (q) => theatreDoor(q, t, next), 1, [x, y], at));
  // first it is only dark, then the line begins to glow in there, then the door grows round it
  form(ctx, shape, `rgba(16,12,38,${lin(0, 0.12, u).toFixed(2)})`);
  if (opens > 0) through(ctx, spreading(shape, opens), picture);
  else inside(ctx, shape, (c) => through(c, circlePts(at[0], at[1], wide, 96), picture, lin(0.08, 0.36, u)));
});
