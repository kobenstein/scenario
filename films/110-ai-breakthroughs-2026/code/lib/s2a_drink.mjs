// Place 18, row 2.20: you at your table in the evening light, in profile, your head thrown back, the neck of the bottle at your mouth. The sun throws the same picture onto the wall behind you.
//   onceAgain(ctx, t, s)              the picture
//   falling(ctx, t, s, mouth)         the pearls that come out of the tube of the picture before
//   up 0..1 = how far the bottle has come from the table to your mouth, back 0..1 = how far your head is thrown back
import {
  art, blob, flatLook, form, glide, H, limb, lin, memo, mix, mixHex, osc, personS, prng, s2, sh, W, xo,
} from '../../../../bausatz/index.mjs';
import { hand, handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { seenFrom } from '../../../../bausatz/slices.mjs';
import { WHO } from './look.mjs';
import { bead, girth, heap, knit, ROWS, smooth } from './s2a_bottle.mjs';
import { ALL, box, contact, litPlate, sheet } from './s2a_parts.mjs';
import { bottleOutline } from './s2a_sun.mjs';

// ── you ──
export const YOU = { x: 1030, y: 2010, h: 1760 };
const UNIT = YOU.h / 1000;
const HIP = -474;
/** What the body does while the head goes back: nod for the head, bow for the hips */
const posture = (back) => ({ nod: mix(-0.2, 3.7, back), bow: mix(0.02, -0.13, back) });
/** A point of the upper body, in units of the body, on the screen. He faces left */
const onBody = ([x, y], bow, t) => {
  const [c, s] = [Math.cos(bow), Math.sin(bow)];
  const [px, py] = [x * c - (y - HIP) * s, HIP + x * s + (y - HIP) * c - 1.6 * Math.sin(t * 1.85)];
  return [YOU.x - UNIT * px, YOU.y + UNIT * py];
};
/** The notch below the nose, found the same way as the head is drawn */
export function mouthAt(t, back) {
  const { nod, bow } = posture(back);
  const tilt = nod * 0.2;
  const [x, y] = seenFrom(Math.PI / 2, tilt).project(0, 25, 47);
  const a = -tilt + 0.012 * Math.sin(t * 0.8) - bow * 0.35;
  return onBody([12 + x * Math.cos(a) - y * Math.sin(a), -922 + x * Math.sin(a) + y * Math.cos(a)], bow, t);
}

// ── the bottle on its way ──
export const STANDS = { x: 500, y: 968, h: 440 }; // on the table, in front of you
const RESTS = [742, 918]; // your hand when it holds nothing
const AT_MOUTH = 350;
const TILT = 2.12; // the bottle leans back over its foot until its neck points down into your mouth
/** Foot, height and rotation of the bottle. up = 0 on the table … 1 at the mouth */
export function bottlePose(t, up, back) {
  const [mx, my] = mouthAt(t, back);
  const h = mix(STANDS.h, AT_MOUTH, up);
  const angle = TILT * up;
  // at the mouth the middle of its opening touches the lips, 0.92 of its height above the foot
  const neck = [mix(STANDS.x, mx, up), mix(STANDS.y - 0.92 * STANDS.h, my, up) - 90 * Math.sin(Math.PI * up) * (1 - up)];
  return { x: neck[0] - Math.sin(angle) * 0.92 * h, y: neck[1] + Math.cos(angle) * 0.92 * h, h, angle };
}

const SIZE = 236;
const HOLD = { ...POSE.mug, index: [3, 34, 50, 22], middle: [0, 44, 42, 22], ring: [-3, 44, 42, 22], little: [-7, 36, 42, 18] };
/** You without your arm: you sit behind the table. look = flat for the shadow */
const body = (ctx, t, { back, look }) => personS(ctx, YOU.x, YOU.y, YOU.h, { t, flip: true, look, hair: WHO.you.hair, arms: 'none', ...posture(back), l: 0.15, r: 1, front: 1, shade: 0.7 });
/** Your arm with the bottle in its hand, in front of the table. bottle(c, pose) draws it standing on (0, 0). holds 0..1 = the hand comes from the table to the bottle and closes round it */
function armAndBottle(ctx, t, { up, back, holds, look: wear, bottle }) {
  const { bow } = posture(back);

  const it = bottlePose(t, up, back);
  const draw = () => {
    if (!bottle) return;
    ctx.save();
    ctx.translate(it.x, it.y);
    ctx.rotate(it.angle);
    bottle(ctx, it);
    ctx.restore();
  };
  // the hand closes round the middle of the bottle, its back towards us
  const grips = [it.x + Math.sin(it.angle) * 0.36 * it.h, it.y - Math.cos(it.angle) * 0.36 * it.h];
  const options = { look: wear, side: 'left', pose: mixPose(POSE.relaxed, HOLD, holds), yaw: mix(150, 160, up), pitch: 8, roll: mix(-62, 38, up), t, l: 0.9, r: 0.2, top: 0.6, shade: 0.8 };
  const size = SIZE * mix(1.12, 1, up);
  const { grip } = handAt(0, 0, size, { ...options, pose: HOLD });
  const [hx, hy] = [mix(RESTS[0], grips[0] - grip.x, holds), mix(RESTS[1], grips[1] - grip.y, holds)];
  const { wrist } = handAt(hx, hy, size, options);
  const shoulder = onBody([6, -748], bow, t);
  const elbow = jointOf(shoulder, wrist, 176 * UNIT, 176 * UNIT, -1);
  const arm = { ...options, elbow, sleeve: false };
  if (wear.flat) {
    draw();
    hand(ctx, hx, hy, size, arm);
  } else {
    hand(ctx, hx, hy, size, { ...arm, only: 'behind' });
    draw();
    hand(ctx, hx, hy, size, { ...arm, only: 'before' });
  }
  sleeveTo(ctx, wear, shoulder, elbow, wrist);
}
/** The sleeve in one piece from the shoulder over the elbow to a cuff, it covers the wrist */
function sleeveTo(ctx, look, shoulder, elbow, wrist) {
  const [coat, lit, dark] = look.coat;
  const long = Math.hypot(wrist[0] - elbow[0], wrist[1] - elbow[1]) || 1;
  const [ux, uy] = [(wrist[0] - elbow[0]) / long, (wrist[1] - elbow[1]) / long];
  /** Along the forearm from the wrist, across it */
  const at = (off, wide) => [wrist[0] + ux * off - uy * wide, wrist[1] + uy * off + ux * wide];
  const outline = limb([shoulder, elbow, at(-46, 0)], [52, 47, 27].map((v) => v * UNIT));
  const cuff = [at(-46, 48), at(14, 43), at(14, -43), at(-46, -48)];
  if (look.flat) {
    form(ctx, outline, coat);
    form(ctx, cuff, coat);
    return;
  }
  const low = Math.max(shoulder[1], elbow[1]);
  const left = Math.min(...outline.map(([x]) => x));
  form(ctx, outline, coat,
    sh(elbow[0] + 40, low + 120, elbow[0] - 30, low - 30, dark, 0.8),
    sh(left - 6, elbow[1] - 50, left + 80, elbow[1] + 10, lit, 0.9));
  form(ctx, cuff, coat, sh(...at(-20, 60), ...at(-20, -10), uy < 0 ? lit : dark, 0.7), sh(...at(-60, 0), ...at(-30, 0), dark, 0.4));
}
/** The elbow between two points, side −1 | 1 */
function jointOf([ax, ay], [bx, by], upper, fore, side) {
  const [dx, dy] = [bx - ax, by - ay];
  const far = Math.min(Math.hypot(dx, dy), (upper + fore) * 0.995);
  const a = Math.atan2(dy, dx) + side * Math.acos(Math.max(-1, Math.min(1, (upper ** 2 + far ** 2 - fore ** 2) / (2 * upper * far))));
  return [ax + upper * Math.cos(a), ay + upper * Math.sin(a)];
}

// ── the kitchen ──
const TABLE = 806; // its far edge
const wall = () => memo('2a evening wall', () => art('2a evening wall', W + 120, TABLE + 80, (c) => {
  c.drawImage(litPlate('evening wall', W + 120, TABLE + 80, [1240, 420], 900, [[0, '#1b0f26'], [0.35, '#3a1c3a'], [0.7, '#6b3347'], [1, '#a05a50']], { low: 0.1, high: 0.8, seed: 171 }), 0, 0);
  c.translate(60, 60);
  // tiles above the table
  const random = prng(172);
  for (let row = 0; row < 3; row++) for (let i = -1; i < 21; i++) {
    const [x, y, lit] = [i * 98 + (row % 2 ? 49 : 0), 512 + row * 98, random()];
    form(c, (q) => q.roundRect(x + 3, y + 3, 92, 92, 7), lit > 0.8 ? '#6a3a4c' : '#552b42', sh(x - 10, y - 10, x + 60, y + 44, '#b06a5e', 0.32 + 0.2 * lit), sh(x + 100, y + 104, x + 50, y + 52, '#22112a', 0.55));
  }
  form(c, box(-60, 498, W + 120, 12), '#7d4550', sh(0, 496, 0, 508, '#e79a72', 0.6));
  // a shelf with what stands on it
  const [sy, x0] = [338, 96];
  form(c, box(x0, sy + 22, 470, 26), '#1d0f28', sh(0, sy + 50, 0, sy + 20, '#140a1e', 0.9));
  const jar = (x, w, h, tone, light) => form(c, (q) => q.roundRect(x, sy - h, w, h, [w * 0.24, w * 0.24, 6, 6]), tone, sh(x - 6, 0, x + w * 0.5, 0, light, 0.75), sh(x + w + 6, 0, x + w * 0.5, 0, '#190d24', 0.8));
  jar(140, 92, 128, '#7a4450', '#ffc898'); jar(250, 76, 92, '#5a4468', '#d8b0d0'); jar(344, 60, 150, '#8a5a40', '#ffd8a0');
  for (const [x, w] of [[430, 104], [436, 92], [442, 80]]) { const y = sy - (x - 430) * 4; form(c, (q) => { q.moveTo(x, y - 30); q.lineTo(x + w, y - 30); q.quadraticCurveTo(x + w * 0.86, y, x + w * 0.66, y); q.lineTo(x + w * 0.34, y); q.quadraticCurveTo(x + w * 0.14, y, x, y - 30); }, '#a0605a', sh(x - 4, 0, x + w * 0.5, 0, '#ffd0a4', 0.7), sh(x + w, 0, x + w * 0.5, 0, '#351a34', 0.7)); }
  form(c, box(x0 - 10, sy, 490, 22), '#8a5048', sh(0, sy - 4, 0, sy + 12, '#ffc48e', 0.8));
}));
const table = () => memo('2a evening table', () => art('2a evening table', W + 120, 340, (c) => {
  c.drawImage(litPlate('evening table light', W + 120, 340, [560, 60], 900, [[0, '#24122a'], [0.4, '#4c2636'], [0.75, '#7e443e'], [1, '#b87150']], { flat: 0.34, low: 0.12, high: 0.86, seed: 173 }), 0, 0);
  c.translate(60, 0);
  const see = (x, y) => [960 + (x - 960) * (1 + y / 420), y]; // its boards run towards us
  for (let i = -6; i < 11; i++) form(c, [see(i * 236, 0), see(i * 236 + 5, 0), see(i * 236 + 7, 340), see(i * 236, 340)], '#1f0f26');
  const random = prng(174);
  for (let i = 0; i < 70; i++) {
    const [x, y, long] = [-900 + 3700 * random(), 14 + 250 * random(), 26 + 70 * random()];
    form(c, limb([see(x, y), see(x + 3, y + long / 2), see(x, y + long)], [0.6, 2, 0.6]), '#331a2c');
  }
  form(c, box(-60, 0, W + 120, 9), '#ffbf8a', sh(W, 0, 700, 0, '#5a2f3a', 0.9));
}));

// ── the sun ──
const LIGHT = { half: 385, top: 48, tall: 800 }; // the window it falls through has a round top and one cross
/** Its light on the wall, the middle at x. The panes one by one, or cross: false = all of it in one */
const onWall = (x, dy = 0, cross = true) => (c) => {
  const { half, top, tall } = LIGHT;
  const lean = 0.09; // it comes from the left, so its right side hangs lower
  const p = (u, v) => [x + u * half, top + dy + v * tall + (u + 1) * half * lean];
  const arch = (a) => [-Math.cos(a), 0.4 - 0.4 * Math.sin(a)];
  const bar = Math.acos(0.04);
  for (const [from, to] of cross ? [[0, bar], [Math.PI - bar, Math.PI]] : [[0, Math.PI]]) {
    for (let i = 0; i <= 26; i++) c[i ? 'lineTo' : 'moveTo'](...p(...arch(mix(from, to, i / 26))));
    const [a, b] = [-Math.cos(from), -Math.cos(to)];
    const lower = (list) => list.forEach((at) => c.lineTo(...p(...at)));
    if (!cross) { lower([[b, 1.5], [a, 1.5]]); c.closePath(); continue; }
    lower([[b, 0.5], [a, 0.5]]);
    c.closePath();
    c.moveTo(...p(a, 0.54));
    lower([[b, 0.54], [b, 1.2], [a, 1.2]]);
    c.closePath();
  }
};
/** The same light on the table: it meets the light on the wall at the far edge */
const onTable = (x) => (c) => {
  for (const [a, b] of [[-1, -0.045], [0.045, 1]]) {
    const [l, r] = [x + a * LIGHT.half, x + b * LIGHT.half];
    [[l, TABLE], [r, TABLE], [r - 210, H + 40], [l - 250, H + 40]].forEach(([px, py], i) => c[i ? 'lineTo' : 'moveTo'](px, py));
    c.closePath();
  }
};
const [AWAY, LOWER] = [580, 34]; // from you to your shadow on the wall
const NEXT = 1560; // from one day's light to the next

// ── row 2.20 ──
const GREY = ['#0c1132', '#6a687c', '#e6e1dc'];
/** What happens when: twice drunk, three times new */
const plan = (s) => {
  const [your, again] = [s.w('your bottle'), s.w('again and')];
  const turn = (a, ...steps) => Object.fromEntries(['knit', 'whole', 'lift', 'mouth', 'empty', 'down', 'gone'].map((name, i) => [name, a + steps[i]]));
  const never = 1e9;
  return [
    turn(your, -0.58, -0.18, -0.14, 0.34, 0.9, 1.24, 1.5),
    turn(again, -0.56, -0.24, -0.2, 0.2, 0.68, 0.98, 1.2),
    { knit: again + 1.2, whole: again + 1.5, lift: never, mouth: never, empty: never, down: never, gone: never + 1 },
  ];
};
/** Where the light stands on the wall: it creeps while you drink, and between two bottles a day goes by */
const lightAt = (t, [one, two, three]) => glide(t, [
  [one.knit - 1.2, 1230], [one.mouth - 0.1, 1490], [one.empty, 1570], [two.whole + 0.1, NEXT + 1380], [two.mouth, NEXT + 1490], [two.empty, NEXT + 1570], [three.whole + 0.1, 2 * NEXT + 1260], [three.whole + 2, 2 * NEXT + 1380],
]);
/** What is left in the bottle lies level, however it is held. full 0..1 */
function liquid(c, h, angle, full) {
  const [dx, dy] = [Math.sin(angle), Math.cos(angle)]; // down
  const part = (from, to) => Array.from({ length: 13 }, (_, i) => mix(from, to, i / 12)).flatMap((v) => [[-girth(v) * h * 0.97, -v * h], [girth(v) * h * 0.97, -v * h]]);
  const outline = (from, to) => { const p = part(from, to); return [...p.filter((_, i) => i % 2 === 0), ...p.filter((_, i) => i % 2).toReversed()]; };
  const depth = outline(0.012, 0.9).map(([x, y]) => x * dx + y * dy);
  const level = mix(Math.max(...depth), Math.min(...depth), full);
  const p = (along, across) => [dx * along - dy * across, dy * along + dx * across];
  for (const [from, to] of [[0.012, 0.33], [0.57, 0.9]]) {
    form(c, outline(from, to), null, (q) => {
      q.globalAlpha *= 0.72;
      form(q, [p(level, -h), p(level, h), p(level + 2 * h, h), p(level + 2 * h, -h)], '#3f9a93', sh(-0.16 * h, 0, 0, 0, '#d9fff0', 0.7), sh(0.17 * h, 0, 0.02 * h, 0, '#0d3c48', 0.8));
      form(q, [p(level - 0.012 * h, -h), p(level - 0.012 * h, h), p(level + 0.012 * h, h), p(level + 0.012 * h, -h)], '#c4f2e2');
    });
  }
}
/** A plant in the corner in front of us: the days go by and it grows. grown 0..1 */
function plant(ctx, t, grown) {
  const [x, y] = [1716, 960];
  const stem = Array.from({ length: 5 }, (_, i) => [x + 34 * Math.sin(i * 0.9) * grown + 5 * osc(t, i / 4, 3), y - (40 + 520 * grown) * (i / 4)]);
  form(ctx, limb(stem, [9, 8, 7, 6, 4]), '#2f4a3c', sh(x - 30, 0, x + 10, 0, '#c9c47a', 0.7));
  const leaves = [[0.3, -1, 1], [0.42, 1, 1], [0.6, -1, 0.9], [0.74, 1, 0.8], [0.9, -1, 0.6], [1, 1, 0.5]];
  leaves.forEach(([at, side, big], i) => {
    const open = s2(lin(at * 0.72 - 0.16, at * 0.72 + 0.2, grown)) * 0.98 + 0.02;
    const k = Math.min(3.999, at * 4);
    const [a, b] = [stem[Math.floor(k)], stem[Math.floor(k) + 1]];
    const [px, py] = [mix(a[0], b[0], k % 1), mix(a[1], b[1], k % 1)];
    const long = 250 * big * open;
    const way = (side > 0 ? -0.5 : Math.PI + 0.5) + side * 0.05 * osc(t, 1, i) + side * 0.5 * (1 - open);
    const [cx, cy] = [Math.cos(way), Math.sin(way)];
    const at2 = (u, v) => [px + cx * u * long - cy * v * long, py + cy * u * long + cx * v * long + 0.2 * u * u * long];
    form(ctx, (c) => blob(c, [at2(0, 0), at2(0.34, -0.21), at2(0.72, -0.17), at2(1, 0.02), at2(0.7, 0.16), at2(0.32, 0.18)]), '#29483c', sh(...at2(0.2, -0.3), ...at2(0.4, 0.06), side > 0 ? '#7f9a5c' : '#e6d488', 0.8), sh(...at2(1.1, 0.3), ...at2(0.4, 0), '#14202a', 0.7));
    form(ctx, limb([at2(0.02, 0), at2(0.5, 0), at2(0.94, 0.02)], [2.4, 2, 0.8]), '#93a86a');
  });
  const w = 150;
  form(ctx, [[x - w, y - 22], [x + w, y - 22], [x + w * 0.72, y + 260], [x - w * 0.72, y + 260]], '#6b3346', sh(x - w - 10, 0, x - 10, 0, '#ffb98a', 0.85), sh(x + w, 0, x, 0, '#1d0f28', 0.85));
  form(ctx, (c) => c.roundRect(x - w - 16, y - 56, 2 * w + 32, 58, 8), '#7d3f4c', sh(x - w - 20, 0, x, 0, '#ffc99c', 0.85), sh(x + w + 10, 0, x + 20, 0, '#26132c', 0.8));
}
/** lastBottle: false leaves out the third one, for the way into the next picture */
export function onceAgain(ctx, t, s, { lastBottle = true, itsShadow = 1 } = {}) {
  const turns = plan(s);
  const i = Math.max(0, turns.findLastIndex(({ knit: from }) => t >= from));
  const one = turns[i];
  const light = lightAt(t, turns);
  const age = Math.min(2, i + (i < 2 ? s2(lin(one.empty, one.gone, t)) : 0));
  const step = Math.min(1, Math.floor(age));
  const hair = mixHex(GREY[step], GREY[step + 1], Math.round((age - step) * 12) / 12);
  const up = s2(lin(one.lift, one.mouth, t)) * (1 - s2(lin(one.empty, one.down, t)));
  const back = s2(lin(mix(one.lift, one.mouth, 0.35), one.mouth + 0.06, t)) * (1 - s2(lin(one.empty - 0.04, mix(one.empty, one.down, 0.75), t)));
  const holds = s2(lin(one.whole - 0.16, one.lift + 0.04, t)) * (1 - s2(lin(one.down - 0.02, one.gone, t)));
  const rows = ROWS * lin(one.knit, one.whole, t) * (1 - lin(one.down + 0.02, one.gone, t));
  const full = mix(0.8, 0.12, lin(one.mouth - 0.1, one.empty, t));

  form(ctx, ALL, '#2a1630');
  ctx.drawImage(wall(), -60, -60);
  const days = [0, 1, 2, 3].map((n) => light - n * NEXT).filter((x) => x > -700 && x < W + 1100);
  const sunny = (c, dx, dy, cross) => days.forEach((x) => onWall(x + dx, dy, cross)(c));
  const bottle = (flat) => (c, { h, angle }) => {
    if (rows < 0.5 || (i === 2 && !lastBottle)) return;
    if (flat) { form(c, bottleOutline(h, 0.93 * Math.min(1, rows / ROWS) + (rows >= ROWS ? 0.07 : 0)).map(([x, y]) => [x, -y]), SHADE); return; }
    const solid = s2(lin(one.whole - 0.06, one.whole + 0.06, t)) * (1 - s2(lin(one.down - 0.06, one.down + 0.04, t)));
    if (solid < 1) knit(c, 0, 0, h, { rows, t });
    if (solid <= 0) return;
    c.save();
    c.globalAlpha *= solid;
    smooth(c, 0, 0, h, { t, water: i === 2 ? 0.66 : 0.013, closed: i === 2 });
    if (i < 2) liquid(c, h, angle, full);
    c.restore();
  };
  // the light on the wall, and in it your shadow
  form(ctx, (c) => sunny(c, 0, 0), '#e88a56', (c) => {
    for (const x of days) { sh(x - 420, 0, x + 120, 700, '#ffd592', 0.8)(c); }
    for (let k = 0; k < 4; k++) form(c, box(-60, 500 + k * 98, W + 120, 5), '#c46c4c');
    c.save();
    c.translate(AWAY, LOWER);
    body(c, t, { back, look: flatLook(SHADE) });
    armAndBottle(c, t, { up, back, holds, look: flatLook(SHADE), bottle: bottle(true) });
    c.restore();
  });
  // you: where the light passes you, your coat is bright, beside it dusky
  const look = { ...WHO.you.look, hair };
  const dusky = (c) => {
    c.globalCompositeOperation = 'source-atop';
    c.fillStyle = 'rgba(48,18,54,0.116)';
    for (const aside of [-22, -11, 0, 11, 22]) { // five times a little: a soft edge, 0.46 in all
      c.beginPath();
      c.rect(-60, -60, W + 120, H + 120);
      sunny(c, aside - AWAY, -LOWER, false); // without the cross: nothing runs through your face
      c.fill('evenodd');
    }
  };
  ctx.drawImage(sheet(2, (c) => { body(c, t, { back, look }); dusky(c); }), 0, 0);

  ctx.drawImage(table(), -60, TABLE);
  form(ctx, (c) => days.forEach((x) => onTable(x - AWAY)(c)), '#d98452', sh(0, H + 60, 0, TABLE + 40, '#8a4640', 0.5), sh(0, TABLE - 60, 0, TABLE + 170, '#ffd592', 0.7), (c) => { // on the table only the bottle and the plant throw one
    const { x, y, h } = STANDS;
    const stands = itsShadow * (1 - s2(lin(0, 0.3, up))) * Math.min(1, rows / 3);
    if (stands > 0) { c.globalAlpha *= stands; form(c, bottleOutline(h, Math.max(0.1, 0.93 * Math.min(1, rows / ROWS))).map(([px, py]) => [x + px + 0.86 * py, y - 0.26 * py]), '#6b3040'); }
  });
  const rounds = i < 2 ? i + lin(one.knit, one.gone, t) : 2;
  plant(ctx, t, mix(0.12, 1, 0.4 * age + 0.1 * rounds)); // mostly while a day goes by, a little all the time
  contact(ctx, STANDS.x, STANDS.y + 6, 0.26 * STANDS.h, '#2a1026', 0.75 * itsShadow * (1 - s2(lin(0, 0.25, up))) * Math.min(1, rows / 6), 0.16);
  theHeap(ctx, t, turns, i);
  ctx.drawImage(sheet(3, (c) => { armAndBottle(c, t, { up, back, holds, look, bottle: bottle(false) }); dusky(c); }), 0, 0);
}
const SHADE = '#6b3044';

const PEARLS = 52;
/** What the bottle is made of. When it comes undone the pearls fall where it stood, and out of the same heap the next one is knitted */
function theHeap(ctx, t, turns, i) {
  const { x, y, h } = STANDS;
  heap(PEARLS, 11).forEach(([px, py], n) => {
    const r = 15;
    const late = n / PEARLS;
    const one = turns[i];
    const into = (turn) => lin(mix(turn.knit, turn.whole, late * 0.7), mix(turn.knit, turn.whole, late * 0.7 + 0.3), t);
    const out = lin(mix(one.down, one.gone, (1 - late) * 0.6), mix(one.down, one.gone, (1 - late) * 0.6 + 0.4), t);
    if (i === 0 && out <= 0) return; // the first time they come straight out of the tube, see falling()
    const u = i > 0 ? into(one) - out : 1 - out; // 0 = in the heap, 1 = in the bottle
    if (u >= 1) return;
    const side = n % 2 ? 1 : -1;
    bead(ctx, mix(x + px * r, x + side * 0.1 * h, u) + side * 120 * Math.sin(Math.PI * u), mix(y + 14 + py * r, y - 0.86 * h * late, u) - 40 * Math.sin(Math.PI * u), r);
  });
}
/** The first bottle: every pearl leaves the mouth of the tube, falls and is knitted in where it lands. mouth(time) = where the tube's mouth is at that time, in this picture */
export function falling(ctx, t, s, mouth) {
  const [one] = plan(s);
  const { x, y, h } = STANDS;
  for (let n = 0; n < PEARLS; n++) {
    const late = n / PEARLS;
    const ends = mix(one.knit, one.whole - 0.04, late);
    const u = lin(ends - 0.34, ends, t);
    if (u <= 0 || u >= 1) continue;
    const [mx, my] = mouth(ends - 0.34);
    bead(ctx, mix(mx, x, xo(u * 0.6)) + 34 * Math.sin(n * 2.4) * (1 - u), mix(my, y - 0.9 * h * late, u ** 1.5), 15);
  }
}
