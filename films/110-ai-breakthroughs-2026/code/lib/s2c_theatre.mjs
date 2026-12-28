// 2.62: the operating theatre from the edge of the table. Two calm hands in the light, above them two pairs of round lamps that look down like eyes.
// The HUMAN pair closes for a moment every few seconds, then the light on that side is gone. The SOFTWARE pair never does.
import { art, at, blob, circlePts, dress, form, H, halo, limb, lin, memo, mix, orb, plate, q4, s2, sh, type, W } from '../../../../bausatz/index.mjs';
import { POSE } from '../../../../bausatz/hands.mjs';
import { LINE } from './look.mjs';
import { graded, inside, tube, way } from './s2c_parts.mjs';
import { handArm } from './s4b_parts.mjs';

/** The four lamps: [x, y, radius] */
export const LAMPS = { human: [[352, 214, 122], [632, 214, 122]], software: [[1288, 214, 122], [1568, 214, 122]] };
const GLOVES = dress(['#2f8078', '#b8f0dc', '#0f3a40'], ['#b9d3cf', '#fffdf2', '#4c7c86']);

const hall = () => memo('2c theatre', () => plate(W + 160, H + 160, (x, y) => {
  const [px, py] = [x - 80, y - 80];
  return 0.12 + 0.5 * Math.exp(-(((px - 960) / 900) ** 2) - ((py - 520) / 420) ** 2) + 0.05 * Math.sin(px * 0.011);
}, [[0, '#06141f'], [0.35, '#0e3440'], [0.7, '#23626a'], [1, '#6fb0a6']], { grain: 0.3, seed: 62 }));
/** The surgeon in green, seen from the table: only the chest, and the cloth between us */
const gown = () => art('2c theatre gown', W, H, (c) => {
  form(c, (q) => blob(q, [[620, -80, 1], [1300, -80, 1], [1420, 160], [1440, 420], [1360, 760, 1], [560, 760, 1], [480, 420], [500, 160]]), '#2f8078', sh(960, -60, 960, 460, '#8fd8c4', 0.55), sh(960, 800, 960, 380, '#0c2f38', 0.9), sh(1480, 300, 1180, 320, '#0c2f38', 0.6), sh(440, 300, 700, 320, '#0c2f38', 0.6));
  for (const points of [[[890, -40], [906, 200], [880, 460], [900, 760]], [[1040, -40], [1030, 240], [1060, 500], [1040, 760]], [[720, 160], [700, 380], [740, 640]], [[1210, 140], [1228, 380], [1180, 660]]]) form(c, limb(points, points.map((_, i) => 5 + 3 * (i % 2))), '#1a5358');
  form(c, limb([[560, 612], [760, 640], [960, 646], [1160, 640], [1360, 612]], [16, 17, 17, 17, 16]), '#1a5358', sh(0, 590, 0, 640, '#6fbcae', 0.7)); // the belt
});
const cloth = () => art('2c theatre cloth', W + 160, 560, (c) => {
  c.translate(80, -560);
  form(c, (q) => blob(q, [[-90, 700, 1], [300, 662], [760, 690], [1180, 676], [1600, 700], [2010, 668, 1], [2010, 1200, 1], [-90, 1200, 1]]), '#14505a', sh(960, 690, 960, 1000, '#4c9a98', 0.8), sh(960, 1140, 960, 860, '#062029', 0.95));
  for (const [x, top, lean] of [[90, 700, -90], [330, 690, -60], [560, 700, -30], [1390, 696, 40], [1620, 704, 70], [1850, 690, 110]]) {
    form(c, limb([[x, top], [x + lean * 0.4, 860], [x + lean, 1120]], [3, 14, 34]), '#0c3640');
    form(c, limb([[x - 16, top + 6], [x - 26 + lean * 0.4, 860], [x - 60 + lean, 1120]], [2, 6, 12]), '#7cc0b6');
  }
});

/** One round lamp. closed 0..1 = how far its lid has come down, on 0..1 = its light, tint = the colour of that light */
function lamp(c, [x, y, r], { closed = 0, on = 1, light = '#fff3d4', cable = 0 }) {
  tube(c, [x + cable, -80], [x, y - r], 30, ['#2c5f6a', '#a6dcd4', '#071a24']);
  form(c, circlePts(x, y, r * 1.17, 72), '#1d4550', sh(x - r, y - r * 1.2, x + r * 0.2, y + r * 0.2, '#a9ddd4', 0.8), sh(x + r, y + r, x, y, '#05131b', 0.8));
  form(c, circlePts(x, y, r, 72), '#0c2a34');
  if (on > 0) {
    c.save();
    c.globalAlpha *= on;
    form(c, circlePts(x, y, r, 72), light, orb(x, y + 10, r * 1.05, '#fffef6', 1));
    c.restore();
    halo(c, x, y, r * 2.5, light, 0.55 * on * (1 - closed), { grain: 0.25 });
  }
  if (closed <= 0) return;
  inside(c, circlePts(x, y, r + 1, 72), (q) => { // the lids meet a little below the middle, like ours
    const seam = y + r * 0.24;
    const upper = mix(y - r * 1.25, seam, closed);
    const lower = mix(y + r * 1.25, seam, closed);
    form(q, (p) => { p.moveTo(x - r * 1.1, y - r * 1.3); p.lineTo(x + r * 1.1, y - r * 1.3); p.lineTo(x + r * 1.1, upper - r * 0.2); p.quadraticCurveTo(x, upper + r * 0.28, x - r * 1.1, upper - r * 0.2); p.closePath(); }, '#2f6f78', sh(x, y - r, x, upper + r * 0.1, '#9ad6cc', 0.7), sh(x, upper + r * 0.2, x, upper - r * 0.3, '#0c2f38', 0.7));
    form(q, (p) => { p.moveTo(x - r * 1.1, y + r * 1.3); p.lineTo(x + r * 1.1, y + r * 1.3); p.lineTo(x + r * 1.1, lower - r * 0.2); p.quadraticCurveTo(x, lower + r * 0.24, x - r * 1.1, lower - r * 0.2); p.closePath(); }, '#1d4d57', sh(x, lower, x, lower + r * 0.4, '#5fa8a4', 0.6));
  });
}
/** A shaft of light from a pair of lamps down to the cloth */
function shaft(c, pair, foot, a, colour) {
  if (a <= 0.01) return;
  const [left, right] = [pair[0][0] - 110, pair[1][0] + 110];
  c.save();
  c.globalAlpha *= a;
  form(c, [[left, 240], [right, 240], [foot + 420, 930], [foot - 420, 930]], null, sh(960, 200, 960, 960, colour, 0.34, 1.4));
  c.restore();
  halo(c, foot, 850, 520, colour, 0.75 * a, { flat: 0.42, grain: 0.3 });
}
const dipOf = (t, when) => { const u = Math.max(0, 1 - Math.abs(t - when) / 0.19); return s2(Math.min(1, u * 1.5)); };
/** How far the human lids are down at t */
const blinks = (t, s) => Math.max(...[s.w('hands') + 0.62, s.w('eyes') - 0.12, s.w('blink') + 0.05, s.w('blink') + 0.95].map((when) => dipOf(t, when)));

const FORCEPS = (c) => {
  for (const side of [-1, 1]) form(c, limb([[-250, side * 5], [-60, side * 26], [120, side * 24], [330, side * 5]], [8, 11, 9, 4]), '#9fb0c4', sh(0, -30, 0, 10, '#ffffff', 0.9));
};
/** We come nearer and go a little aside: from the human pair to the other. How large, how far */
const eyeAt = (t, s) => { const u = lin(s.a - 0.5, s.b + 0.6, t); return [1.02 + 0.16 * u, mix(-76, 92, u)]; };
/** A lamp on the screen while we come nearer: x, y, radius */
export const lampOn = ([x, y, r], t, s) => { const [k, aside] = eyeAt(t, s); return [960 + (x - 960 - aside) * k, 420 + (y - 420) * k, r * k]; };
export const theatre = graded(twoPairs, { x: 960, y: 480, r: 1150, near: '#eceeec', far: '#5e7080' });
function twoPairs(ctx, t, s) {
  const { human, software } = LAMPS;
  const closed = blinks(t, s);
  const wake = at(t, s.w('second') - 0.15, 0.5, s2);
  const [warm, cool] = ['#fff0cc', '#d9fbff'];
  const [push, aside] = eyeAt(t, s);
  ctx.save();
  ctx.translate(960, 420);
  ctx.scale(push, push);
  ctx.translate(-960 - aside, -420);
  ctx.drawImage(hall(), -80, -80);
  ctx.drawImage(gown(), 0, 3 * Math.sin(t * 1.6));
  ctx.drawImage(cloth(), -80, 560);
  const left = 1 - closed;
  if (closed > 0 || wake < 1) { // where no lamp shines the green sinks back
    for (const [x, a] of [[470, closed], [1450, 1 - wake]]) if (a > 0) halo(ctx, x, 640, 900, '#04121a', 0.8 * a, { op: 'source-over', grain: 0.2 });
  }
  shaft(ctx, human, 640, left, warm);
  shaft(ctx, software, 1280, wake, cool);
  // the way in: a ring in the cloth, and in it the violet cave of the picture before
  form(ctx, (q) => q.ellipse(960, 872, 128, 40, 0, 0, 7), '#0b2630', sh(840, 840, 980, 880, '#bfeee4', 0.9));
  form(ctx, (q) => q.ellipse(960, 872, 104, 29, 0, 0, 7), '#5a2f66', orb(960, 892, 90, '#f0a5a0', 0.9));
  // hands: shadows on the cloth first, they fall towards us
  for (const [x, a] of [[668, left], [1270, wake]]) halo(ctx, x, 900, 300, '#03161e', 0.75 * mix(0.4, 1, a), { op: 'source-over', flat: 0.3, grain: 0.3 });
  const work = 5 * Math.sin(t * 1.9);
  const both = { look: GLOVES, plain: true, t, sleeve: 70, top: 1, shade: 0.7 };
  handArm(ctx, GLOVES, [1340, 200], [1600, 590], [1246, 800 + 0.4 * work], 104, 400, { ...both, side: 'left', pose: POSE.relaxed, yaw: 164, pitch: 26, roll: 206, l: 0.2, r: 0.35 + 0.45 * wake });
  handArm(ctx, GLOVES, [580, 200], [320, 590], [690, 770 + work], 104, 400, {
    ...both, pose: POSE.fine, yaw: 150, pitch: 14, roll: 138, l: 0.3 + 0.5 * left, r: 0.2, holding: null,
  });
  forcepsIn(ctx, [768, 838 + work], [936 + 3 * Math.sin(t * 3.1), 872]);
  for (const place of human) lamp(ctx, place, { closed, light: warm, cable: -40 });
  for (const place of software) lamp(ctx, place, { closed: 1 - wake, on: wake, light: cool, cable: 40 });
  ctx.restore();
  const name = (text, x, when, colour) => type(ctx, text, lampOn([x, 0, 0], t, s)[0], 424, { size: 46, font: 'sans', weight: 700, sp: 11, align: 'center', color: colour, a: at(t, when, 0.35) });
  name('HUMAN', 492, s.w('human') - 0.1, '#fff0cc');
  name('SOFTWARE', 1428, s.w('second') + 0.1, LINE.light);
}
function forcepsIn(c, from, to) {
  const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
  c.save();
  c.translate(mix(from[0], to[0], 0.4), mix(from[1], to[1], 0.4));
  c.rotate(angle);
  c.scale(0.42, 0.42);
  FORCEPS(c);
  c.restore();
}

/** 2.61 → 2.62: we draw back. The round picture shrinks and is the glass of one of the lamps, the wall of the tube becomes its housing */
export const tubeToLamp = way(0.6, 1.1, (ctx, u, { before, after, t, next }) => {
  const e = q4(lin(0, 0.86, u));
  const [x, y, r] = lampOn(LAMPS.human[1], t, next);
  const k = Math.exp(mix(0, Math.log(r / 478), e));
  const [cx, cy] = [mix(960, x, e), mix(540, y, e)];
  after(ctx);
  const edge = mix(1240, r * 1.17, q4(lin(0, 0.8, u)));
  ctx.save();
  ctx.globalAlpha *= 1 - s2(lin(0.72, 0.98, u));
  inside(ctx, circlePts(cx, cy, edge, 96), (c) => {
    c.translate(cx - 960 * k, cy - 540 * k);
    c.scale(k, k);
    before(c);
  });
  ctx.restore();
  halo(ctx, cx, cy, edge * 1.5, '#fff0cc', 0.5 * s2(lin(0.5, 0.9, u)) * (1 - lin(0.9, 1, u)));
});
