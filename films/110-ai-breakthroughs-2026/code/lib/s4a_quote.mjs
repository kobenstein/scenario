// Place two, rows 4.21 and 4.22. The golden step from exactly the side is one level line, and it moves with his voice. His words appear above it as he says them. On „human understanding" it gets dark below.
// Then the line is the edge of the lowest step again: on every step somebody sits bent over a board and draws the step he sits on. One has been at it so long that his beard lies in a heap round his shoes.
import { blob, circlePts, clamp, form, glide, halo, limb, lin, mix, mixHex, orb, osc, personS, rgba, s2, scaled, sh, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { crowd, GOLD } from './look.mjs';
import { ALL, arm, box, camera, H, shadowOn, turnBy, way } from './s4a_parts.mjs';
import { vessel } from './s4a_stairs.mjs';
import { below, stairs, STEP } from './s4a_yard.mjs';

export const LEVEL = 676; // height of the line in the picture
// how loud he is, 25 values per second, 0 … 100, measured on the clip
const VOICE = '3 2 2 5 37 90 75 66 52 53 43 68 35 57 92 87 78 63 72 45 11 85 87 90 71 38 10 7 2 8 36 90 55 51 39 10 8 9 30 44 46 35 35 17 4 3 4 65 99 100 69 44 14 4 3 2 2 1 7 27 35 30 20 17 18 15 8 2 2 1 5 27 41 31 20 19 22 16 8 13 33 38 28 22 14 12 38 53 27 4 2 3 73 75 14 5 4 19 27 8 4 3 18 32 21 7 3 17 7 13 24 13 5 2 2 1 1 1 2 1 3 2 3 13 7 4 3 61 90 93 80 72 70 23 6 4 43 38 8 5 2 5 8 68 78 84 64 41 22 3 2 1 1 2 2 3 3 4 4 3 3 3 49 81 43 80 84 79 72 54 46 63 62 31 48 83 34 65 74 63 63 62 50 56 52 32 22 15 7 3 2 54 48 59 39 40 35 25 21 21 21 23 37 35 37 10 3 3 35 82 74 56 33 39 50 29 4 16 54 46 33 10 4 2 35 38 23 6 4 1 2 3 2 2 1'.split(' ').map((v) => Number(v) / 100);
const loud = (q) => { // smoothed a little: the line swings, it does not flicker
  const at = (i) => VOICE[Math.round(i)] ?? 0;
  const x = q * 25;
  let sum = 0;
  for (let j = -3; j <= 3; j++) sum += at(clamp(x + j, 0, VOICE.length - 1)) * (4 - Math.abs(j));
  return q < 0 || q > VOICE.length / 25 ? 0 : sum / 16;
};
// his words, exactly as he says them, with the second in the clip at which each one begins
const LINES = [
  [['“We', 0.15], ['have', 0.3], ['a', 0.45], ['Lean', 0.62], ['verification', 0.85], ['that', 1.65], ['says', 1.85], ['the,', 2.3]],
  [['the', 2.8], ['Riemann', 3.1], ['hypothesis', 3.55], ['is,', 4.3], ['is', 4.8], ['solved,', 4.95], ['is', 5.45], ['true,', 5.55]],
  [['but', 6.3], ['we', 6.42], ["don't", 6.52], ['have', 6.7], ['a', 6.85], ['human', 6.95], ['understanding', 7.4]],
  [['of,', 7.95], ['of', 8.28], ['why', 8.4], ['that', 8.6], ['is', 8.7], ['yet.”', 8.84]],
];
export const when = (s) => ({ a: s.r('4.21'), clip: s.T.clip('C7').start, b: s.r('4.22'), first: s.T.G('first', 0, s.r('4.22') - 0.05), slow: s.T.G('slow', 0, s.r('4.22')), e: s.r('4.23') });

/** The golden line through points, core and shine. a = how much it has turned from the pole into gold */
export function golden(ctx, points, t, a = 1) {
  const stroke = (w, colour, alpha) => { ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = colour; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore(); };
  const u = Math.round(a * 12) / 12;
  for (let i = 8; i > 0; i--) stroke(12 + i * i * 1.5, GOLD.base, 0.06 * a);
  stroke(mix(17, 11, a), mixHex('#262a4a', GOLD.base, u), 1);
  stroke(mix(5, 5, a), mixHex('#8f9cc8', GOLD.core, u), 1);
}
/** Height of the line at x while he speaks */
function levelAt(x, t, m) {
  const q = t - m.clip;
  const far = Math.abs(x - W / 2) / 960;
  const heard = loud(q - far * 0.28); // it runs from the middle to both ends
  const swing = Math.sin(x * 0.021 - q * 21 * Math.sign(x - W / 2 || 1)) * 0.65 + Math.sin(x * 0.047 + q * 27) * 0.35;
  return LEVEL + swing * 62 * heard * (1 - 0.55 * far) + 1.2 * Math.sin(x * 0.01 + t * 2);
}
export const level = (x, t, s) => levelAt(x, t, when(s));
export const voiceLine = (t, m) => Array.from({ length: 161 }, (_, i) => { const x = -60 + (i / 160) * (W + 120); return [x, levelAt(x, t, m)]; });
/** Everything but the line and the words */
function quiet(ctx, t, s) {
  const m = when(s);
  const q = t - m.clip;
  const heard = loud(q);
  const gone = s2(lin(6.85, 7.75, q)); // the light below goes out
  form(ctx, ALL, '#0d0c22', sh(0, LEVEL, 0, 60, '#3a2c2a', 0.55 + 0.2 * heard));
  // the undersides of the old steps, going up to the left behind the words. Their lower edges catch the gold
  for (let i = 0; i < 6; i++) {
    const [x, y] = [1180 - i * 262 - 14 * Math.sin(t * 0.25), 560 - i * 118];
    form(ctx, box(x, y, 560, 58), '#15142f', sh(0, y + 66, 0, y + 14, GOLD.base, (0.34 - 0.055 * i) * (0.7 + 0.5 * heard)), sh(x + 560, 0, x + 200, 0, '#0d0c22', 0.6));
    form(ctx, box(x, y + 55, 560, 4), rgba(GOLD.light, 0.1 - 0.015 * i)); // so faint that it does not strike through his words
  }
  // below: the face of the golden step and its light, until it goes dark
  form(ctx, box(-80, LEVEL, W + 160, H), '#2b1d14', sh(0, LEVEL - 10, 0, LEVEL + 250, GOLD.deep, 0.95 * (1 - gone)), orb(W / 2, LEVEL, 900, GOLD.base, (0.4 + 0.25 * heard) * (1 - gone)));
  const down = LEVEL + (H + 200 - LEVEL) * (1 - gone);
  if (gone > 0) form(ctx, [[-80, down + 40], [W + 80, down - 40], [W + 80, H + 200], [-80, H + 200]].map(([x, y]) => [x, Math.max(LEVEL, y - 160 * gone)]), '#06050f');
  // a thermos somebody forgot, black against the light
  const jump = 9 * loud(q - 0.06);
  halo(ctx, 1700, LEVEL, 330, GOLD.base, 0.25 + 0.2 * heard, { flat: 0.7 });
  scaled(ctx, 1716, LEVEL - 6 - jump, 330, (c) => vessel(c, 'flask', { side: -1, power: 0.6, tint: 0.55 }), 0.012 * Math.sin(t * 22) * heard);
}
/** Row 4.21, clip C7 */
export function quote(ctx, t, s) {
  spoken(ctx, t, s);
  golden(ctx, voiceLine(t, when(s)), t);
}
/** The picture without its line */
export function spoken(ctx, t, s) {
  const q = t - when(s).clip;
  quiet(ctx, t, s);
  const size = 106;
  LINES.forEach((words, row) => {
    let x = 120;
    for (const [word, at] of words) {
      const a = s2(lin(at - 0.04, at + 0.12, q));
      const text = word.replace("'", '’');
      if (a > 0) type(ctx, text, x, 176 + row * 128 + 14 * (1 - a), { size, color: row >= 2 ? '#ffe9b0' : '#fbf3e0', a });
      x += widthOf(ctx, text, { size }) + 20;
    }
  });
  const small = s2(lin(0.05, 0.35, q));
  if (small > 0) type(ctx, 'MARTIN BRIDSON · ORIGINAL AUDIO · NUMBERPHILE · NOV 2026', 122, 862, { size: 30, font: 'sans', weight: 600, sp: 2, color: '#e9d6ac', a: small });
}

// ── row 4.22: they draw the steps ──
export const viewAt = (t, m) => { const [ex, ey, ez, ax, ay, az, f] = glide(t, [[m.b - 0.6, [-6.9, -4.55, 12.4, 0.6, -4.05, 10.2, 1240]], [m.b + 0.35, [-6.9, -4.5, 12.2, 0.6, -4.0, 9.8, 1220]], [m.slow - 0.6, [-7.0, -3.7, 10.6, 0.6, -3.05, 7.2, 1200]], [m.e + 0.6, [-6.9, -3.1, 9.2, 0.6, -2.5, 5.6, 1200]]]); return camera({ eye: [ex, ey, ez], at: [ax, ay, az], f }); };
const SEATS = [[0, 1.0, 31], [1, -1.5, 12], [2, 0.7, 23], [3, -1.7, 5], [5, -1.6, 41], [6, 0.8, 8], [7, -1.5, 27], [8, -0.2, 36]]; // step, x, person. Nobody on step 4: whoever sits there sticks to the beard of the man on step 5
/** Somebody on a folding stool, bent over a board on the knees, drawing. Units of a body, feet at 0. write = phase of the pencil */
function drawer(c, who, t, { beard = 0, warm = 1, stop = 0, bend = 0.4 } = {}) {
  const { look, hair } = crowd(who);
  const lamp = { ...look, ...(beard ? { hair: '#aeb7c6' } : null), coat: [mixHex(look.coat[0], '#1d3a46', 0.35), '#ffcf8a', look.coat[2]] };
  c.lineWidth = 15; // the stool
  c.lineCap = 'round';
  for (const [a, b] of [[[-130, 0], [60, -258]], [[60, 0], [-130, -258]]]) { c.strokeStyle = '#3b4a54'; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); }
  form(c, box(-150, -276, 230, 26), '#4c6470', sh(90, 0, -60, 0, '#ffcf8a', 0.5));
  const write = [10 * Math.sin(t * 7.3 + who) * (1 - stop), 7 * Math.sin(t * 11.1 + who) * (1 - stop)];
  const bent = (p) => { const [x, y] = turnBy(p, bend, [0, -474]); return [x - 30, y + 214]; }; // where a point of the standing body is now
  arm(c, lamp, bent([14, -764]), [330 + write[0], -432 + write[1]], { far: true, bend: 1, rim: 1, lit: warm });
  personS(c, 0, 0, 1000, { look: lamp, hair, t: t + who, sit: 1, bow: bend, nod: -0.75 + 0.2 * osc(t, 1, who, 1.7), arms: 'none', l: 0.12, r: warm, shade: 0.85, front: 1 });
  if (beard) { // it grows from cheeks and chin, lies in his lap, falls over his knees and lies in a heap round his shoes
    const sway = 7 * Math.sin(t * 1.3);
    const shine = [sh(420, -560, 220, -380, '#fff2d8', 0.85), sh(60, 0, 230, 0, '#5a6c80', 0.65)];
    form(c, (q) => blob(q, [[40, -12], [96, -78], [210, -112], [340, -104], [452, -64], [520, -14], [470, 10], [300, 16], [110, 14]]), '#bcc4d0', ...shine);
    form(c, (q) => blob(q, [[156, -648], [186, -606], [214, -594], [252, -604], [276, -548], [266, -460], [304, -392], [360 + sway, -310], [380 + sway, -160], [406, -40], [300, -20], [200, -30], [214 + sway, -190], [204, -300], [144, -380], [140, -480], [146, -580]]), '#ccd2dc', ...shine);
    c.strokeStyle = '#8f9caf';
    c.lineWidth = 5;
    for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(166 + i * 17, -576 + 5 * Math.abs(i - 3)); c.bezierCurveTo(158 + i * 19, -470, 190 + i * 24, -380, 232 + i * 24 + sway, -270); c.bezierCurveTo(250 + i * 24 + sway, -180, 220 + i * 34, -100, 170 + i * 56, -18); c.stroke(); }
  }
  form(c, [[210, -372], [452, -470], [470, -450], [228, -350]], '#e8dcc0', sh(470, -470, 260, -360, '#fff7e0', 0.8)); // the board and on it the step
  arm(c, lamp, bent([-10, -762]), [372 + write[0], -452 + write[1]], { bend: 1, rim: 1, lit: warm, held: (q, [px, py]) => form(q, limb([[px - 8, py + 14], [px + 26, py - 62]], [5, 5], 8), '#f0c89a') });
}
function lampOn(ctx, cam, spot, t, i) {
  const [x, y, k] = cam.put(spot);
  const glow = 0.9 + 0.1 * Math.sin(t * 6 + i * 2);
  halo(ctx, x, y - 0.4 * k, 1.5 * k, '#ffc67c', 0.55 * glow, { grain: 0.4 });
  form(ctx, limb([[x, y], [x, y - 0.42 * k], [x + 0.1 * k, y - 0.55 * k]], [0.02 * k, 0.014 * k, 0.014 * k], 6), '#26414c');
  form(ctx, [[x + 0.0 * k, y - 0.6 * k], [x + 0.2 * k, y - 0.6 * k], [x + 0.27 * k, y - 0.44 * k], [x - 0.07 * k, y - 0.44 * k]], '#3a6470', sh(x + 0.28 * k, 0, x, 0, '#ffdfa8', 0.8));
  form(ctx, (c) => c.ellipse(x + 0.1 * k, y - 0.44 * k, 0.16 * k, 0.035 * k, 0, 0, 7), '#fff0c4');
}
export function seat(ctx, cam, i, t, { stop = 0 } = {}) {
  for (const [step, x, who] of SEATS) {
    if (step !== i) continue;
    const place = [x, -STEP.high * (step + 1), STEP.deep * (step + 0.3)];
    const [px, py, k, depth] = cam.put(place);
    if (depth < 0.6 || px < -900 || px > W + 900) continue;
    shadowOn(ctx, cam, place, 1.3, [1.0, -1.1], (c) => form(c, (q) => blob(q, [[-260, 0], [-300, -500], [-100, -950], [200, -900], [330, -400], [240, 0]]), '#06121c'), 0.55);
    lampOn(ctx, cam, [x - 0.1, place[1], STEP.deep * (step + 0.86)], t, i);
    const h = 1.72 * k;
    scaled(ctx, px, py, h / 1000, (c) => drawer(c, who, t, { beard: step === 5 ? 1 : 0, stop }));
    if (step % 2 === 0) { // tea next to it, steaming
      const cup = cam.put([x - 0.75, place[1], STEP.deep * (step + 0.7)]);
      scaled(ctx, cup[0], cup[1], cup[2] * 1.15, (c) => vessel(c, step % 4 ? 'cup' : 'pot', { side: 1, power: 0.8, tint: 0.2 }));
      for (let n = 0; n < 3; n++) { const v = (t * 0.45 + n / 3 + step * 0.2) % 1; form(ctx, circlePts(cup[0] + 0.05 * k * Math.sin(v * 7 + n), cup[1] - (0.34 + 0.5 * v) * k, (0.03 + 0.06 * v) * k, 14), rgba('#cfe4e4', 0.3 * (1 - v) * Math.min(1, v * 5))); }
    }
  }
}
export function drawers(ctx, t, s) {
  const m = when(s);
  drawerRoom(ctx, viewAt(t, m), t, 1, t - m.b);
}
/** The room of 4.22 with any camera. near 1 = the bent back in front is there … 0 = it has slid out on the left */
export function drawerRoom(ctx, cam, t, near, since) {
  below(ctx, cam, t, { mood: 'dusk', open: 1, tone: '#0a1f2c', cloth: '#17414e', beam: 0.35, up: null });
  stairs(ctx, cam, t, { stone: 'lamp', gold: 1, on: (c, i) => seat(c, cam, i, t) });
  if (near <= 0) return;
  scaled(ctx, 225 - 18 * since - 1100 * (1 - near), 1330 + 500 * (1 - near), 1.3, (c) => drawer(c, 44, t, { warm: 0.9, bend: 0.3 }));
  halo(ctx, 760, 1010, 620, '#ffc67c', 0.32 * near, { grain: 0.4 });
}
/** Into 4.22: the line stays where it is and is the edge of the lowest step, the room opens above and below it */
export const edgeAgain = way(0.4, 1.0, (ctx, u, { before, after, t, s }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const m = when(s);
  const cam = viewAt(t, m);
  const ends = [cam.put([-STEP.wide, -STEP.high * 9, STEP.deep * 8]), cam.put([-STEP.wide, -STEP.high * 9, STEP.deep * 9])];
  const v = s2(lin(0, 0.6, u));
  const slope = (ends[1][1] - ends[0][1]) / (ends[1][0] - ends[0][0]);
  const at = (x) => mix(LEVEL, ends[0][1] + (x - ends[0][0]) * slope, v);
  const [left, right] = [mix(-80, ends[0][0], v), mix(W + 80, ends[1][0], v)];
  before(ctx);
  const gap = s2(lin(0.12, 1, u)) * 1250;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-90, at(-90) - gap);
  ctx.lineTo(W + 90, at(W + 90) - gap);
  ctx.lineTo(W + 90, at(W + 90) + gap);
  ctx.lineTo(-90, at(-90) + gap);
  ctx.clip();
  after(ctx);
  ctx.restore();
  ctx.save();
  ctx.globalAlpha *= lin(0, 0.2, u) * (1 - s2(lin(0.7, 1, u)));
  golden(ctx, [[left, at(left)], [right, at(right)]], t);
  ctx.restore();
  return null;
});
