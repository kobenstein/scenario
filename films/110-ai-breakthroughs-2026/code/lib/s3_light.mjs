// The last light over part 3: where a picture has one lamp, one window or one low sun, everything far from it sinks into shadow, so the lamp stays the brightest place.
// It is laid over the finished picture and depends on the time alone. During a transition it is laid over the transition, never over the two pictures in it.
import { H, lin, mix, s2, W } from '../../../../bausatz/index.mjs';

/** [row, seconds after its beginning] from … to, the lamp on screen at both ends, a = how deep the far corners sink, tone = their colour */
const LAMPS = [
  { from: ['3.01', 0.3], to: ['3.02', 3.4], at: [[300, 60], [420, 160]], a: 0.4, tone: '#4a558f' }, // low sun over the slope
  { from: ['3.02', 3.8], to: ['3.05', 1.4], at: [[320, 200], [320, 200]], a: 0.42, tone: '#4a4f8c' },
  { from: ['3.05', 4.0], to: ['3.06', 5.0], at: [[1080, 330], [1000, 400]], a: 0.72, tone: '#3b5570' }, // the window on the tiles
  { from: ['3.08', -0.3], to: ['3.09', 0.1], at: [[960, 520], [960, 500]], a: 0.45, tone: '#5a3a5c' },
  { from: ['3.10', 4.5], to: ['3.11', 0.1], at: [[1000, 420], [1000, 300]], a: 0.5, tone: '#4a4484' },
  { from: ['3.12', 0.9], to: ['3.13', 0.5], at: [[960, 470], [960, 470]], a: 0.45, tone: '#524a86' },
  { from: ['3.15', 2.6], to: ['3.16', 3.5], at: [[1300, 330], [1300, 330]], a: 0.68, tone: '#46507e' }, // the sun behind the palms
  { from: ['3.17', 0.6], to: ['3.18', 0.0], at: [[1380, 380], [1240, 420]], a: 0.6, tone: '#46507e' },
  { from: ['3.18', 0.9], to: ['3.19', 0.1], at: [[960, 420], [960, 420]], a: 0.34, tone: '#4d4a7c' },
  { from: ['3.19', 0.0], to: ['3.20', 0.4], at: [[720, 330], [720, 330]], a: 0.5, tone: '#4b4380' },
  { from: ['3.21', 1.7], to: ['3.22', 2.6], at: [[1300, 400], [360, 300]], a: 0.6, tone: '#4b4380' }, // his lamp
  { from: ['3.24', 0.9], to: ['3.25', 1.8], at: [[1300, 420], [940, 460]], a: 0.72, tone: '#433f7c' }, // his window
  { from: ['3.26', 0.3], to: ['3.27', 3.9], at: [[960, 470], [960, 470]], a: 0.42, tone: '#3c4482' },
  { from: ['3.28', 0.2], to: ['3.30', -0.2], at: [[900, 430], [960, 420]], a: 0.4, tone: '#4b3f70' },
  { from: ['3.30', 0.4], to: ['3.31', 1.0], at: [[960, 230], [980, 330]], a: 0.68, tone: '#3b5560' }, // the lamp behind the paper
  { from: ['3.31', 2.2], to: ['3.31', 7.4], at: [[260, 160], [300, 160]], a: 0.55, tone: '#4a3f7c' }, // the tall windows
  { from: ['3.34', 0.8], to: ['3.35', 0.5], at: [[1420, 160], [1420, 160]], a: 0.4, tone: '#3f6458' },
  { from: ['3.35', -0.05], to: ['3.35', 4.9], at: [[1000, 420], [1000, 400]], a: 0.42, tone: '#465a86' },
  { from: ['3.38', 0.4], to: ['3.38', 6.0], at: [[1640, 380], [1560, 380]], a: 0.56, tone: '#4a4078' }, // the lamp on her table
  { from: ['3.40', 0.7], to: ['3.41', 2.0], at: [[960, 560], [960, 420]], a: 0.4, tone: '#3f6a78' },
  { from: ['3.44', 0.6], to: ['3.44', 2.1], at: [[1240, 200], [900, 330]], a: 0.5, tone: '#7a5560' }, // the open window
  { from: ['3.45', 0.4], to: ['3.45', 7.3], at: [[620, 330], [620, 400]], a: 0.42, tone: '#6d4c60' }, // the low sun in the garden
];
const FADE = 0.55;
const start = (s, [row, after]) => s.r(row) + after;

/** Lays the lamps over the picture on ctx. s = any shot */
function overAll(ctx, t, s) {
  for (const { from, to, at, a, tone } of LAMPS) {
    const [t0, t1] = [start(s, from), start(s, to)];
    if (t <= t0 || t >= t1) continue;
    const on = a * s2(lin(t0, t0 + FADE, t)) * (1 - s2(lin(t1 - FADE, t1, t)));
    if (on <= 0) continue;
    const u = s2(lin(t0, t1, t));
    const [x, y] = [mix(at[0][0], at[1][0], u), mix(at[0][1], at[1][1], u)];
    ctx.save();
    ctx.setTransform(ctx.canvas.width / W, 0, 0, ctx.canvas.height / H, 0, 0);
    ctx.globalAlpha = on;
    ctx.globalCompositeOperation = 'multiply';
    const far = ctx.createRadialGradient(x, y, 160, x, y, 1240);
    far.addColorStop(0, '#ffffff');
    far.addColorStop(0.35, blend('#ffffff', tone, 0.42));
    far.addColorStop(0.7, blend('#ffffff', tone, 0.86));
    far.addColorStop(1, tone);
    ctx.fillStyle = far;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }
}
const blend = (one, two, u) => `#${[1, 3, 5].map((i) => Math.round(mix(parseInt(one.slice(i, i + 2), 16), parseInt(two.slice(i, i + 2), 16), u)).toString(16).padStart(2, '0')).join('')}`;

let within = 0; // > 0 while a transition draws the pictures it is made of
const whole = (draw, when) => (...all) => {
  within++;
  try {
    draw(...all);
  } finally {
    within--;
  }
  if (!within) overAll(all[0], ...when(all));
};
const way = (transition) => transition && { ...transition, fn: whole(transition.fn, ([, , , , t, s]) => [t, s]) };
/** The same shots with the light over them */
export const underTheLamp = (shots) => shots.map((shot) => ({
  ...shot,
  ...(shot.draw && { draw: whole(shot.draw, ([, t, s]) => [t, s]) }),
  ...(shot.out && { out: typeof shot.out === 'function' ? (...all) => way(shot.out(...all)) : way(shot.out) }),
  ...(shot.fromClip && { fromClip: way(shot.fromClip) }),
}));
