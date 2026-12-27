// 5.03 · The front of the clinic at night: ten windows with a small lamp in each, seven moons over the roof for the seven nights of a first week. Five lamps go out, one after the other, and nothing else moves.
// The wall is the same one that the pipes of 5.02 run along. Its measures: units of that picture (three to one pixel of the crib in 5.01), y grows downwards.
import { art, blob, circlePts, form, H, halo, limb, lin, mix, orb, rgba, rrPts, s2, sh, spoken, W, withUnit, words } from '../../../../bausatz/index.mjs';
import { clipped } from './s3_teile.mjs';
import { BRASS, step } from './s5_teile.mjs';
import { bareTree } from './trees.mjs';

/** What the camera sees: (x, y) in the middle of the screen, size = px per unit */
export const FRONT_VIEW = { x: 1944, y: -862.5, size: 0.8 };
export const ROOF = -1262;
export const inView = ({ x, y, size }, more = 60) => ({ left: x - (W / 2 + more) / size, right: x + (W / 2 + more) / size, top: y - (H / 2 + more) / size, foot: y + (H / 2 + more) / size });
export function place(ctx, { x, y, size }, draw) {
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.scale(size, size);
  ctx.translate(-x, -y);
  withUnit(size, () => draw(ctx));
  ctx.restore();
}
/** A number 0..1 that belongs to a place */
const chance = (i, k, n = 0) => { const x = Math.sin(i * 127.1 + k * 311.7 + n * 74.7) * 43758.5453; return x - Math.floor(x); };

/** The wall of the clinic: large blocks of plaster, only as many as one sees */
export function wall(c, view) {
  const { left, right, top, foot } = inView(view);
  const from = Math.max(top, ROOF);
  if (from >= foot) return;
  form(c, (q) => q.rect(left, from, right - left, foot - from), '#121c66');
  const [wide, high] = [344, 172];
  for (let k = Math.floor((from - ROOF) / high); ROOF + k * high < foot; k++) for (let i = Math.floor(left / wide) - 1; i * wide < right; i++) {
    const [x, y] = [i * wide + (k % 2 ? wide / 2 : 0), ROOF + k * high];
    if (x + wide < left || x > right) continue;
    const [tone, bright] = [chance(i, k), chance(i, k, 1)];
    form(c, (q) => q.roundRect(x + 2.5, y + 2.5, wide - 5, high - 5, 5), step('#111b62', '#1c2980', tone, 6), sh(x, y, x + 170, y + 130, '#4255bd', 0.14 + 0.3 * bright));
  }
}

// ── the windows ──
export const PANE = { w: 212, h: 284, r: 22 };
/** The middles of the ten windows, five above and five below */
export const PANES = Array.from({ length: 10 }, (_, i) => [1802 + 284 * (i % 5), i < 5 ? -1004 : -584]);
/** A bare tree in front of the wall, nearer to us: it moves faster than the wall when the camera flies */
export function nearTree(ctx, { x, y, size }) {
  const away = 1 / size - 0.42; // how far the camera is from the tree
  if (away < 0.08) return;
  const k = 1 / away;
  const [sx, sy] = [W / 2 + (1352 - x) * k, H / 2 + (-60 - y) * k];
  if (sx + 420 * k < 0 || sx - 420 * k > W || sy - 700 * k > H) return;
  const picture = art('bare tree before the clinic', 840, 760, (c) => bareTree(c, 420, 750, 640, { seed: 8, colour: '#070b36', lit: '#4a5cc0', levels: 6 }), 1.2);
  form(ctx, (c) => c.rect(sx - 15 * k, sy - 24 * k, 30 * k, 900 * k), '#070b36');
  ctx.drawImage(picture, sx - 420 * k, sy - 750 * k, 840 * k, 760 * k);
}
/** Which lamps go out, in this order. Window HIS stays lit: behind it is Kyle (5.04) */
export const GOES = [3, 5, 1, 9, 7];
export const HIS = 2;

const LIT = { back: '#dd8f43', top: '#8d4334', glow: '#ffdf9a', rail: '#7d3f2e', cloth: ['#c9653f', '#ffd08a', '#7a3036'], thing: '#a5533a', lamp: '#fff4cf', foot: '#8d4b2c' };
const DARK = { back: '#0c1248', top: '#080c36', glow: '#141c62', rail: '#070b33', cloth: ['#121a5e', '#2d3b98', '#090e3e'], thing: '#1a2470', lamp: '#25339a', foot: '#0a0f42' };
const LAMPS = [ // small lamps for small children, standing on y = 0, about 84 high
  (q) => blob(q, [[-26, -10], [-34, -34], [-22, -66], [6, -80], [26, -74], [6, -62], [-4, -40], [4, -18], [24, -8], [4, 0]]), // a moon
  (q) => blob(q, [[-14, 0, 1], [-11, -34], [-40, -40], [-34, -66], [0, -84], [34, -66], [40, -40], [11, -34], [14, 0, 1]], { k: 0.42 }), // a mushroom
  (q) => { for (let i = 0; i < 10; i++) { const [r, a] = [i % 2 ? 19 : 44, (i / 10) * 2 * Math.PI - Math.PI / 2]; q[i ? 'lineTo' : 'moveTo'](r * Math.cos(a), -42 + r * Math.sin(a)); } q.closePath(); }, // a star
  (q) => blob(q, [[-44, -8], [-46, -34], [-26, -44], [-14, -66], [14, -66], [26, -46], [46, -38], [46, -10], [24, 0], [-22, 0]]), // a cloud
  (q) => blob(q, [[-26, 0], [-34, -28], [-20, -46], [-26, -82], [-12, -88], [-4, -52], [4, -52], [12, -88], [26, -82], [20, -46], [34, -28], [26, 0]]), // a rabbit
  (q) => { q.moveTo(-32, 0); q.lineTo(-32, -44); q.lineTo(-42, -44); q.lineTo(0, -84); q.lineTo(42, -44); q.lineTo(32, -44); q.lineTo(32, 0); q.closePath(); }, // a house
  (q) => { q.arc(0, -40, 38, 0, 7); q.closePath(); }, // a ball
  (q) => blob(q, [[-48, -30], [-30, -56], [6, -58], [28, -36], [40, -46], [44, -66], [54, -52], [50, -30], [32, -8], [0, 0], [-34, -4]]), // a whale
  (q) => blob(q, [[-24, 0], [-34, -22], [-26, -44], [-34, -62], [-22, -72], [-10, -62], [10, -62], [22, -72], [34, -62], [26, -44], [34, -22], [24, 0]]), // a bear
  (q) => blob(q, [[-8, 0], [-30, -30], [-30, -58], [0, -82], [30, -58], [30, -30], [8, 0]]), // a balloon
];
const TOYS = [ // what hangs over the beds
  (q) => blob(q, [[-13, 2], [-4, -8], [12, -12], [6, -2], [12, 6], [-2, 8]]),
  (q) => { q.arc(0, 0, 9, 0, 7); q.closePath(); },
  (q) => blob(q, [[-12, 5], [-13, -4], [-4, -9], [6, -10], [13, -2], [11, 6]]),
];
/** The room behind window i, its middle at 0, 0: a bed, a lamp on the window sill, curtains */
function room(c, i, tones, on) {
  const { w, h } = PANE;
  const lampX = [-46, 40, -34, 48, -52, 34, 46, -38, 42, -30][i];
  const deep = 84; // how far down the lamp stands
  form(c, (q) => q.rect(-w / 2 - 4, -h / 2 - 4, w + 8, h + 8), tones.back, sh(0, -h / 2 - 10, 0, 30, tones.top, 0.95), on ? orb(lampX, deep - 46, 165, '#f3b45c', 0.9, 1.2) : sh(lampX, h / 2, 0, -h / 2, tones.glow, 0.5));
  // the mobile over the bed
  const [mx, my] = [-lampX * 0.7, -84 + 18 * chance(i, 3)];
  form(c, (q) => q.rect(mx - 1.2, -h / 2 - 4, 2.4, h / 2 + my), tones.thing);
  form(c, limb([[mx - 44, my + 7], [mx, my], [mx + 44, my + 5]], [2.4, 3, 2.4], 20), tones.thing);
  for (const [n, dx] of [[0, -42], [1, 0], [2, 42]]) {
    const long = 24 + 22 * chance(i, n, 5);
    form(c, (q) => q.rect(mx + dx - 0.9, my + 4, 1.8, long), tones.thing);
    c.save();
    c.translate(mx + dx, my + long + 10);
    form(c, TOYS[(i + n) % 3], tones.thing);
    c.restore();
  }
  // the bed
  form(c, (q) => q.roundRect(-w, 30, 2 * w, 11, 5), tones.rail, on ? sh(lampX, 28, lampX + 130, 30, '#c97a48', 0.9) : null);
  for (let x = -w / 2 + 6; x < w / 2; x += 23) form(c, (q) => q.rect(x, 36, 6.5, 130), tones.rail);
  // the lamp
  if (on) halo(c, lampX, deep - 40, 108, '#ffcf7e', 0.6, { grain: 0.3 });
  c.save();
  c.translate(lampX, deep);
  c.scale(1.12, 1.12);
  form(c, LAMPS[i], tones.lamp, on ? orb(0, -38, 46, '#ffffff', 0.9) : sh(-40, -80, 0, -30, '#4a5cc4', 0.6), sh(50, 6, 10, -20, on ? '#ffb04a' : '#101858', 0.8));
  c.restore();
  form(c, (q) => q.roundRect(-w / 2 - 6, deep - 2, w + 12, h, 0), on ? '#a8592f' : '#0e1550', on ? orb(lampX, deep, 120, '#ffe2a4', 0.95) : null, sh(0, h / 2, 0, deep + 10, on ? '#5d2b2c' : '#070b33', 0.8)); // the inner sill
  curtains(c, i, tones, on);
}
/** Two curtains, tied back at the sides of window i */
function curtains(c, i, tones, on) {
  const { w, h } = PANE;
  for (const side of [-1, 1]) {
    const out = side * (w / 2 + 6);
    const reach = side * (i === HIS ? w / 2 - 12 : w / 2 - 20 - 14 * chance(i, side, 8));
    const knot = [side * (w / 2 - 8), 20 + 20 * chance(i, side, 9)];
    form(c, (q) => blob(q, [[out, -h / 2 - 8, 1], [reach * (i === HIS ? 0.78 : 0.6), -h / 2 - 8, 1], [reach * (i === HIS ? 0.93 : 0.8), -60], [knot[0] - side * 6, knot[1] - 12], [reach * 0.98, 84], [reach, 170, 1], [out, 170, 1]], { k: 0.45 }), tones.cloth[0], on ? sh(reach * 0.5, 20, side * (w / 2 + 4), -20, tones.cloth[1], 0.8) : sh(0, -h / 2, 0, 0, tones.cloth[1], 0.35), sh(side * (w / 2 + 6), 0, reach, 0, tones.cloth[2], 0.9));
    for (const share of [0.3, 0.62]) form(c, limb([[mix(out, reach * 0.55, share), -h / 2], [mix(out, reach * 0.7, share), -40], [knot[0], knot[1]]], [1, 3, 1], 16), rgba(tones.cloth[2], 0.7));
    form(c, limb([[side * (w / 2 + 4), knot[1] - 4], [knot[0] - side * 12, knot[1] + 2]], [5, 5], 8), tones.cloth[1]);
  }
}
const roomArt = (i, on) => art(`night window ${i} ${on ? 'lit' : 'dark'}`, PANE.w + 8, PANE.h + 8, (c) => { c.translate(PANE.w / 2 + 4, PANE.h / 2 + 4); room(c, i, on ? LIT : DARK, on); }, 1.3);

/**
 * One window. open 0..1: 0 = the round mouth of a pipe, 1 = the whole window · light 0..1 = its lamp · inside(c) = what one sees through it instead of the painted room. Such a window stands open, so no bars cross it
 */
export function nightWindow(c, i, { open = 1, light = 1, inside = null } = {}) {
  const [x, y] = PANES[i];
  const lampX = [-46, 40, -34, 48, -52, 34, 46, -38, 42, -30][i];
  const w = mix(84, PANE.w, open);
  const h = mix(84, PANE.h, open);
  const r = mix(42, PANE.r, open);
  const [mx, my] = [x + mix(lampX * 0.4, 0, open), y + mix(20, 0, open)];
  const frame = mix(15, 17, open);
  const tones = [step(BRASS[0], '#3a4db4', open, 10), step(BRASS[1], '#aebcf6', open, 10), step(BRASS[2], '#18236e', open, 10)];
  const outer = rrPts(mx - w / 2 - frame, my - h / 2 - frame, w + 2 * frame, h + 2 * frame, r + frame, 60);
  halo(c, x + lampX * 0.5, y + 24, mix(170, 330, open), '#ff9a4a', 0.42 * light, { grain: 0.4 });
  form(c, outer.map(([px, py]) => [px + 10, py + 15]), rgba('#04061f', 0.6));
  form(c, outer, tones[0], sh(mx - w / 2 - 20, my - h / 2 - 20, mx + 10, my + 10, tones[1], 0.7), sh(mx + w / 2 + 20, my + h / 2 + 20, mx, my, tones[2], 0.95));
  clipped(c, rrPts(mx - w / 2, my - h / 2, w, h, r, 60), (q) => {
    if (inside) {
      inside(q);
      q.save();
      q.translate(x, y);
      curtains(q, i, LIT, true);
      q.restore();
    } else {
      if (light < 1) q.drawImage(roomArt(i, false), x - PANE.w / 2 - 4, y - PANE.h / 2 - 4, PANE.w + 8, PANE.h + 8);
      if (light > 0) {
        q.save();
        q.globalAlpha *= light;
        q.drawImage(roomArt(i, true), x - PANE.w / 2 - 4, y - PANE.h / 2 - 4, PANE.w + 8, PANE.h + 8);
        q.restore();
      }
    }
    form(q, (z) => { z.rect(mx - w / 2 - 2, my - h / 2 - 2, w + 4, h + 4); }, null, sh(mx - w / 2 - 4, my - h / 2 - 4, mx - w / 2 + 30, my - h / 2 + 34, '#0a0f3e', 0.85));
    if (open > 0.02 && !inside) { // the bars of the window
      const [thick, a] = [mix(0, 9, open), open];
      const bars = (z) => { z.rect(mx - thick / 2, my - h / 2 - 2, thick, h + 4); z.rect(mx - w / 2 - 2, my - 44 - thick / 2, w + 4, thick); };
      form(q, bars, rgba(step('#101a5a', '#5a3a4c', light, 8), a));
    }
  });
  if (open > 0.05) { // the outer sill grows out of the frame
    const half = (w / 2 + frame + 14) * open;
    form(c, (q) => q.roundRect(mx - half + 8, my + h / 2 + frame + 6, 2 * half, 24 * open, 5), rgba('#04061f', 0.55));
    form(c, (q) => q.roundRect(mx - half, my + h / 2 + frame - 6, 2 * half, 24 * open, 5), step('#3a4db4', '#6a6ac0', light, 8), sh(0, my + h / 2 + frame - 8, 0, my + h / 2 + frame + 8, step('#8fa0ea', '#ffd9a0', light, 8), 0.85), sh(mx + half, 0, mx, 0, '#1b2776', 0.8));
  }
}

// ── the roof and the sky with seven nights ──
/** One moon: full = 1, half = 0 */
function moon(c, x, y, r, full) {
  halo(c, x, y, 3.4 * r, '#8fa2ff', 0.38, { grain: 0.4 });
  form(c, circlePts(x, y, r, 40), '#2b3794');
  const side = (from, to, wide) => Array.from({ length: 21 }, (_, i) => { const a = mix(from, to, i / 20); return [x + wide * r * Math.cos(a), y + r * Math.sin(a)]; });
  form(c, [...side(Math.PI / 2, 1.5 * Math.PI, 1), ...side(-Math.PI / 2, Math.PI / 2, full)], '#f1edff', sh(x + r, y + r, x - 0.2 * r, y - 0.2 * r, '#a9a6e6', 0.8), (q) => { for (const [dx, dy, d] of [[-0.35, -0.3, 0.2], [-0.5, 0.3, 0.14], [0.1, 0.35, 0.22], [0.3, -0.25, 0.13]]) form(q, circlePts(x + dx * r, y + dy * r, d * r, 14), rgba('#b9b4ea', 0.6)); });
}
const NIGHTS = [1, 0.95, 0.83, 0.65, 0.43, 0.2, 0];
export function roofAndSky(c, view) {
  const { left, right, top } = inView(view);
  if (top >= ROOF) return;
  form(c, (q) => q.rect(left, top, right - left, ROOF - top), '#1a2170', sh(0, ROOF - 520, 0, ROOF - 120, '#090e3c', 0.95), sh(0, ROOF + 40, 0, ROOF - 230, '#5b4796', 0.75));
  for (let i = 0; i < 46; i++) { const [x, y] = [660 + 2500 * chance(i, 1), ROOF - 60 - 330 * chance(i, 2)]; form(c, circlePts(x, y, 1.6 + 1.8 * chance(i, 4), 8), rgba('#cfd6ff', 0.35 + 0.5 * chance(i, 5))); }
  NIGHTS.forEach((full, i) => { const u = i / 6; moon(c, mix(860, 2940, u), ROOF - 96 - 78 * Math.sin(Math.PI * u), 33, full); });
  // the edge of the roof with its vents and a wind sock for the helicopter
  for (const [x, w, h] of [[1180, 90, 34], [1300, 40, 58], [2120, 150, 30], [2620, 46, 52], [2690, 80, 28]]) form(c, (q) => q.roundRect(x, ROOF - 14 - h, w, h + 20, 4), '#0c1348', sh(x, 0, x + 0.6 * w, 0, '#2c3a94', 0.7));
  form(c, (q) => q.rect(left, ROOF - 18, right - left, 40), '#27358f', sh(0, ROOF - 20, 0, ROOF + 4, '#8c9af0', 0.8));
  form(c, (q) => q.rect(left, ROOF + 20, right - left, 26), rgba('#04061f', 0.5));
}

// ── the picture ──
export function windowsPlan(s) {
  const w = (phrase, id = '5.03') => s.T.G(phrase, 0, s.r(id) - 0.2);
  const first = w('babies') + 0.45;
  return { a: s.r('5.03'), half: w('Half'), week: w('first'), out: GOES.map((_, i) => first + 0.46 * i), end: s.r('5.04') };
}
/** How bright the lamp behind window i is */
export const lampAt = (t, p, i) => { const n = GOES.indexOf(i); return n < 0 ? 1 : 1 - s2(lin(p.out[n], p.out[n] + 0.55, t)); };
export function halfWords(ctx, t, s, a = 1) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  const from = s.r('5.03') - 0.3;
  words(ctx, t, spoken(s.T, 'Half', 'Half', from), 104, 512, { size: 240 });
  words(ctx, t, spoken(s.T, 'in', 'week', s.T.G('illness', 0, from)).map((word) => ({ ...word, w: { THEIR: 'THE', 'WEEK.': 'WEEK' }[word.w] ?? word.w })), 114, 596, { size: 49, font: 'sans', weight: 600, sp: 2, color: '#c3c9ff' });
  ctx.restore();
}
