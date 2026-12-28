// Row 1.25: a hall in a museum. Everybody crowds round a marble giant of whom we only see the calves. Right in front of us lies a flat stone, and nobody looks at it.
import {
  art, blob, clamp, form, H, halo, limb, lin, memo, mix, personF, personS, plate, q4, rgba, s2, sh, soft, type, W,
} from '../../../../bausatz/index.mjs';
import { box, dust, shaft, still } from './s1a_parts.mjs';
import { crowd } from './look.mjs';
import { stonesAt } from './s1a_field.mjs';
import { onStone, outlineOfStone, stone, stoneShadow } from './stone.mjs';

export const REST = { x: 740, y: 792, wide: 1010, up: 24, turn: -0.05 }; // how the stone lies in the hall
export const ABOVE = { x: 960, y: 480, wide: 1200, up: 90, turn: 0 }; // and how it lies from straight above
const HORIZON = 430;
const hall = () => art('1a hall', W + 120, H + 120, (c) => {
  c.drawImage(memo('1a hall wall', () => plate(W + 120, H + 120, (x, y) => clamp(0.86 - Math.hypot((x - 380) * 0.55, y - 330) / 1150 + 0.02 * Math.sin(x * 0.03)), [[0, '#3f2c3a'], [0.35, '#7d594f'], [0.72, '#c29a72'], [1, '#f6deae']], { grain: 0.26, seed: 25 })), 0, 0);
  c.translate(60, 60);
  // blocks of the wall
  for (let r = 0; r < 5; r++) for (let i = -1; i < 9; i++) form(c, box(i * 260 + (r % 2) * 130, r * 112 - 20, 256, 108), null, sh(i * 260 + (r % 2) * 130, r * 112 - 40, i * 260 + 80 + (r % 2) * 130, r * 112 + 60, '#fff0cc', 0.14));
  for (let r = 1; r < 5; r++) form(c, box(-60, r * 112 - 24, W + 120, 4), 'rgba(92,58,58,0.28)');
  // the high window on the left, the sun stands behind it
  form(c, (q) => { q.moveTo(150, 420); q.lineTo(150, 40); q.arc(290, 40, 140, Math.PI, 0); q.lineTo(430, 420); q.closePath(); }, '#fff6d6', sh(520, 460, 300, 200, '#ffd99a', 0.6));
  for (const x of [150, 243, 337, 430]) form(c, box(x - 6, -110, 12, 530), '#96705f', sh(x - 20, 0, x + 6, 0, '#ffe9bd', 0.5));
  for (const y of [120, 272, 418]) form(c, box(140, y, 300, 11), '#96705f', sh(0, y - 10, 0, y + 8, '#ffe9bd', 0.5));
  // door into the next hall
  form(c, (q) => { q.moveTo(1690, 470); q.lineTo(1690, 190); q.arc(1782, 190, 92, Math.PI, 0); q.lineTo(1874, 470); q.closePath(); }, '#6a4a50', sh(1660, 200, 1840, 400, '#d9a078', 0.6));
  // floor of stone slabs
  form(c, box(-60, HORIZON + 40, W + 120, 800), '#7e5c54', sh(200, 430, 820, 780, '#eec994', 0.7), sh(W, H + 100, 900, 600, '#3a2733', 0.85));
  for (let i = -14; i < 18; i++) form(c, [[960 + i * 86, HORIZON + 40], [962 + i * 86, HORIZON + 40], [964 + i * 330, H + 60], [956 + i * 330, H + 60]], 'rgba(76,48,52,0.4)');
  for (const y of [486, 512, 552, 612, 706, 860]) form(c, box(-60, y, W + 120, 2 + (y - 470) * 0.012), 'rgba(76,48,52,0.4)');
}, 1);
/** Feet and calves of a giant in marble, cut off by the upper edge of the picture */
const giant = () => art('1a giant', 760, 640, (c) => {
  form(c, [[60, 470], [700, 470], [730, 620], [30, 620]], '#8f7470', sh(-60, 400, 420, 600, '#ffe6bb', 0.75), sh(800, 640, 500, 520, '#4c3742', 0.7));
  form(c, box(40, 452, 680, 26), '#cdb5a4', sh(0, 440, 500, 480, '#fff6dc', 0.7));
  const marble = [sh(60, 0, 330, 60, '#ffffff', 0.7), sh(700, 200, 470, 160, '#7b6a80', 0.75)];
  for (const [dx, turn] of [[0, 1], [262, 1]]) {
    const at = (pts) => pts.map(([x, y, corner]) => [120 + dx + x * turn, y, corner]);
    form(c, (q) => blob(q, at([[52, -40, 1], [214, -40, 1], [232, 60], [218, 180], [176, 300], [168, 372], [196, 410], [252, 432], [262, 456, 1], [40, 456, 1], [44, 410], [66, 340], [50, 230], [28, 90]]), { k: 0.45 }), '#dccfcb', ...marble.map((step) => step), sh(120 + dx + 260, 200, 120 + dx + 150, 160, '#8a7890', 0.75), sh(120 + dx - 10, 100, 120 + dx + 110, 130, '#ffffff', 0.75));
    form(c, limb(at([[118, 20], [128, 130], [112, 250]]), [2, 7, 2], 24), 'rgba(140,120,146,0.45)');
    form(c, limb(at([[82, 372], [128, 384], [168, 374]]), [2, 5, 2], 16), 'rgba(140,120,146,0.5)');
    for (let i = 0; i < 4; i++) form(c, limb(at([[206 + i * 14, 430 + i * 4], [216 + i * 14, 454]]), [2, 3], 8), 'rgba(120,100,126,0.6)');
  }
}, 1);
/** Those who have arrived, with their backs to us: [x, y of the feet, person, holds up a phone]. Their size follows from where they stand */
const VISITORS = [[1030, 652, 2, 0], [1108, 668, 11, 1], [1236, 648, 7, 0], [1392, 660, 18, 0], [1476, 650, 4, 1], [1180, 716, 15, 0], [1330, 742, 13, 1], [1560, 700, 9, 0], [1650, 762, 5, 1]];
/** Those who are still coming, past the stone, without a glance at it: [x at the start, px per second, y, person, size] */
const COMING = [[330, 142, 684, 16, 1], [402, 142, 690, 19, 0.6], [36, 158, 706, 6, 1], [-330, 170, 676, 21, 1]];
const tallAt = (y) => 1.09 * (y - 440);
const thrown = (ctx, x, y, h) => form(ctx, [[x - 0.1 * h, y - 4], [x + 0.11 * h, y - 2], [x + h * 1.02, y + h * 0.3], [x + h * 0.8, y + h * 0.32]], 'rgba(48,26,40,0.45)');
/** All of them, from far to near */
function people(ctx, t, start) {
  const standing = VISITORS.map(([x, y, who, phone], i) => ({ y, draw: () => {
    const h = tallAt(y);
    const shuffle = s2(lin(0.3, 0.7, Math.sin(t * 0.9 + i * 2.4))) - s2(lin(0.3, 0.7, Math.sin(t * 0.9 + i * 2.4 - 2))); // from one foot to the other
    const up = phone ? s2(lin(-0.2, 0.5, Math.sin(t * 1.1 + i * 1.9))) : 0;
    thrown(ctx, x + 7 * shuffle, y, h);
    personF(ctx, x + 7 * shuffle, y, h, { ...crowd(who), t: t + i, back: 1, arms: phone ? 'reach' : 'down', raise: 0.35 + 0.6 * up, lean: 9 * shuffle, nod: 0.75, turn: 0.5 * Math.sin(t * 1.1 + i * 1.7), l: 1, r: 0.1, shade: 0.7 });
  } }));
  const walking = COMING.map(([from, pace, y, who, size], i) => ({ y, draw: () => {
    const h = tallAt(y) * size;
    const gone = pace * (t - start + 0.5);
    const x = from + gone;
    thrown(ctx, x, y, h);
    personS(ctx, x, y, h, { ...crowd(who), t: t + i, ph: gone / (0.77 * h) + i * 0.3, amp: 1, nod: 0.6, l: 1, r: 0.25, shade: 0.6 });
  } }));
  [...standing, ...walking].sort((a, b) => a.y - b.y).forEach(({ draw }) => draw());
}
/** One right in front of us takes a picture of the giant, then goes on */
function closest(ctx, t, start) {
  const leaves = Math.max(0, t - start - 3.2);
  const x = 1742 + 6 * Math.sin(t * 1.3) + 330 * leaves ** 1.5;
  if (x > 2250) return;
  personF(ctx, x, 1395, 960, { ...crowd(14), t, back: 1, arms: 'reach', raise: 0.42 + 0.4 * s2(lin(start + 0.7, start + 1.3, t)) * (1 - s2(lin(start + 2.7, start + 3.3, t))) + 0.02 * Math.sin(t * 3), lean: -12 * s2(lin(start + 0.7, start + 1.3, t)), nod: 0.6, turn: -0.3, ph: leaves * 1.1, amp: clamp(leaves * 3), l: 0.9, r: 0.05, shade: 0.9 });
}
/** The sun of the window catches the edge of the stone that nobody sees */
export function rim(ctx, x, y, wide, options, a = 1) {
  const edge = outlineOfStone(x, y, wide, options);
  const lit = [...edge.slice(-56), ...edge.slice(0, 26)]; // they begin at the top and go round clockwise
  halo(ctx, x - 0.2 * wide, y - 40, 0.5 * wide, '#ffe9b4', 0.34 * a, { flat: 0.4 });
  form(ctx, limb(lit, [1, 6, 7, 5, 1], 80), rgba('#fffbe8', 0.95 * a));
}
const rope = () => soft('1a near rope', 900, 420, (c) => {
  form(c, limb([[760, 30], [760, 440]], [22, 24], 8), '#8a5d3c', sh(690, 0, 780, 0, '#ffdf9f', 0.8));
  form(c, limb([[740, 60], [520, 210], [230, 240], [90, 150]], [24, 25, 25, 24], 60), '#6a2f4a', sh(300, 120, 300, 270, '#e7a3a8', 0.6));
  form(c, limb([[80, 110], [80, 460]], [22, 24], 8), '#8a5d3c', sh(10, 0, 100, 0, '#ffdf9f', 0.8));
}, 8);
const plinth = (ctx, lift = 0) => {
  const y = 1010 + lift;
  form(ctx, [[60, 760 + lift], [1430, 716 + lift], [1640, y - 36], [20, y + 30]], '#5b5a48', sh(100, 640 + lift, 900, 960 + lift, '#e0d2a0', 0.6), sh(1700, 1000 + lift, 1100, 860 + lift, '#23271f', 0.6));
  form(ctx, [[20, y + 30], [1640, y - 36], [1640, H + 400], [20, H + 400]], '#3d3f33', sh(0, y, 700, y + 120, '#b3a77c', 0.5));
};
/** The slip of cardboard on a thread */
function tag(ctx, t, put, a = 1) {
  const [x, y] = put([452, -190]); // the number stays above the subtitles
  const swing = 0.1 * Math.sin(t * 2.3) + 0.03 * Math.sin(t * 3.7); // the draught of everybody who hurries past
  ctx.save();
  ctx.globalAlpha *= a;
  form(ctx, limb([put([350, -160]),[x + 30, y + 36], [x + 96, y + 74]], [2.4, 2, 2.4], 24), '#6b2f42');
  ctx.translate(x + 96, y + 74);
  ctx.rotate(0.1 + swing);
  form(ctx, [[8, 22], [286, 22], [320, 70], [22, 84]], 'rgba(20,22,16,0.45)');
  form(ctx, [[0, 0], [34, -44], [286, -62], [298, 62], [30, 52]], '#f6ead0', sh(-20, -60, 200, 40, '#ffffff', 0.6), sh(330, 90, 200, 0, '#c9a98a', 0.6));
  form(ctx, (c) => c.ellipse(32, 2, 10, 10, 0, 0, 6.29), '#6b2f42');
  ctx.transform(1, -0.07, 0.03, 1, 0, 0);
  type(ctx, '26', 172, 47, { size: 116,align: 'center', color: '#3b2333' });
  ctx.restore();
}
export function museum(ctx, t, when, { item = true, lift = 0 } = {}) {
  ctx.save();
  ctx.translate(0, lift);
  const drift = 14 * lin(when.start, when.start + 6, t);
  ctx.save();
  ctx.translate(-drift * 0.4, 0);
  ctx.drawImage(hall(), -60, -60);
  ctx.drawImage(giant(), 868, -52, 872, 734); // reaches past the upper edge
  // the light of the window as a lane through the room
  shaft(ctx, [[150, -80], [430, -80], [1540, 1150], [420, 1180]], [260, 60], [960, 980], '#ffe2a6', 0.5);
  form(ctx, box(-60, -60, W + 140, H + 120), null, sh(W + 60, 240, 760, 420, '#2b1a34', 0.62), sh(-60, H + 60, 260, 640, '#2b1a34', 0.5)); // the hall lies in the shade, only the lane of light does not
  people(ctx, t, when.start);
  ctx.restore();
  dust(ctx, t, { seed: 25, count: 46, from: [260, 60, 900, 820], fly: [40, 60], life: 5, sway: 26, size: [1.4, 4], colour: '#fff1c8', a: 0.75 });
  plinth(ctx);
  ctx.restore();
  if (!item) return;
  const { x, y, wide, up, turn } = REST;
  const at = [x - drift * 1.2, y + lift];
  stoneShadow(ctx, ...at, wide, { up, turn, long: 150, colour: '#191a14' });
  stone(ctx, ...at, wide, { up, turn, lines: 0 });
  rim(ctx, ...at, wide, { up, turn });
  closest(ctx, t, when.start);
  tag(ctx, t, onStone(...at, wide, { up, turn }));
  ctx.drawImage(rope(), 1590 - drift * 2, 700 + lift, 900, 420);
}

/** 1.24 ⇒ 1.25: the folder STONES falls open, we go in, and its cover is the wall of the hall */
export function folderToHall(ctx, u, { before, after, t }, was, field) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const open = q4(lin(0, 0.5, u));
  const { p, k } = stonesAt(t, was);
  const v = q4(lin(0.08, 0.96, u));
  const big = Math.exp(mix(0, Math.log((W * 1.16) / (0.86 * k)), v));
  const [x, y] = [mix(p[0], 960, v), mix(p[1], 560, v)];
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(big, big);
  ctx.translate(-p[0], -p[1]);
  field(ctx, open);
  ctx.restore();
  // what lies between the covers: the hall, as wide as the folder
  const [w, h] = [0.86 * k * big, mix(0.02, 0.6, open) * k * big];
  const picture = still(0, after);
  ctx.save();
  ctx.beginPath();
  const top = y - h * 0.62;
  ctx.roundRect(x - w / 2, top, w, h * 1.06, 12 * (1 - v));
  ctx.clip();
  ctx.globalAlpha *= s2(lin(0.1, 0.4, u));
  const fit = mix(w / W, 1, s2(lin(0.7, 1, u)));
  ctx.translate(x, mix(top + (h * 1.06) / 2, 540, s2(lin(0.7, 1, u))));
  ctx.scale(fit, fit);
  ctx.drawImage(picture, -960, -540);
  ctx.restore();
}
