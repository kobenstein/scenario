// S.51, S.52: Simon sorts what works from what only sounds good, his film on the screen, and the running shoes that stay for you.
import { circlePts, clamp, form, halo, handShape, limb, LOOK, mix, P, personF, s2, scaled, type } from '../../../../bausatz/index.mjs';
import { joint } from '../../../../bausatz/person-parts.mjs';
import { blot, faded, lay, lineOf, scenery, smooth, step, TAU, tone, upTo } from './g_kit.mjs';
import { body, fade, rim } from './signs.mjs';

export const DESK = { back: 700, front: 866 }; // edges of the long table
export const SCREENAT = { x: 86, y: 62, w: 690, h: 388, bar: 82 }; // the screen on the wall with the bar below the picture
export const PLANK = { x: 1190, y: 96, w: 560, h: 232 }; // the wooden sign
const [LEFT, RIGHT] = [{ x: 400, w: 420, h: 176 }, { x: 1530, w: 420, h: 176 }]; // the crates: middle, width, height
const TOP = 846; // the foot of what stands on the table

// ── things ──
/** A running shoe from the side, (x, y) = middle of its sole, w = length, flip = toe to the left */
function shoe(c, x, y, w, { flip = 1, rot = 0, tones = ['#3f8f9a', '#d8fbf0', '#1f4070'] } = {}) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.scale((w / 200) * flip, w / 200);
  const upper = smooth([[-92, -18, 1], [-90, -70], [-60, -82], [-34, -58], [6, -48], [44, -36], [86, -26], [98, -8, 1]]);
  body(c, upper, tones[0], fade(100, -60, -10, -10, tones[1], 0.7), fade(-96, -10, -30, -50, tones[2], 0.7));
  lineOf(c, [[-70, -14], [-40, -40], [-14, -14]], [[9, '#ffd070']]);
  for (const dx of [-26, -8, 10, 28]) lineOf(c, [[dx, -58 + (dx + 26) * 0.2], [dx + 10, -42 + (dx + 26) * 0.2]], [[6, '#fff6e0']]);
  form(c, smooth([[-98, -20, 1], [-60, -16], [40, -12], [104, -14, 1], [104, 0], [92, 8], [-86, 8], [-100, 0]]), '#fff1d8', fade(-90, 12, 0, -14, '#e0906c', 0.55));
  c.restore();
}
/** A pair of running shoes that points at us, (x, y) = middle of the soles, w = width of the pair */
export function pair(c, x, y, w) {
  scaled(c, x, y, w / 240, (q) => {
    for (const side of [-1, 1]) {
      const s = (px) => side * px;
      const upper = smooth([[s(16), -8, 1], [s(14), -60], [s(34), -118], [s(70), -132], [s(104), -114], [s(114), -56], [s(110), -8, 1]]);
      form(q, smooth([[s(40), -120], [s(48), -150], [s(72), -160], [s(94), -148], [s(100), -116], [s(70), -104]]), '#1f4070');
      body(q, upper, '#3f8f9a', fade(s(64) - 60, -130, s(64) + 10, -40, '#d8fbf0', 0.8), fade(s(64) + 56, 0, s(64), -50, '#1f4070', 0.7));
      for (const [i, v] of [-108, -92, -76].entries()) lineOf(q, [[s(46 - i * 2), v], [s(88 + i * 2), v + 9]], [[7, '#fff6e0']]);
      body(q, smooth([[s(18), -44], [s(62), -58], [s(108), -42], [s(114), -10, 1], [s(12), -10, 1]]), '#ffc24e', fade(s(64) - 50, -56, s(64) + 20, -14, '#fff6c8', 0.8));
      form(q, (p) => p.roundRect(s(64) - 56, -16, 112, 26, 11), '#fff1d8', fade(s(64), 14, s(64), -14, '#d08a7c', 0.6));
    }
  });
}
function dumbbell(c, x, y, w, rot = 0) {
  scaled(c, x, y, w / 200, (q) => {
    form(q, (p) => p.roundRect(-60, -10, 120, 20, 8), '#b7b4d8', fade(0, -12, 0, 8, '#ffffff', 0.8));
    for (const s of [-1, 1]) for (const [dx, h] of [[62, 84], [84, 62]]) body(q, (p) => p.roundRect(s * dx - 12, -h / 2, 24, h, 8), '#4a4a94', fade(s * dx + 12, -h / 2, s * dx - 8, h / 2, '#ffd9a4', 0.7));
  }, rot);
}
function pillow(c, x, y, w, rot = 0) {
  scaled(c, x, y, w / 200, (q) => {
    const shape = smooth([[-98, -50], [-40, -62], [40, -60], [98, -52], [92, 0], [98, 50], [40, 60], [-40, 62], [-98, 50], [-92, 0]]);
    body(q, shape, '#f6dcd0', fade(90, -60, -40, 30, '#fffaf0', 0.9), fade(-90, 60, 10, -10, '#b88ab4', 0.65), rim(shape, '#c9a0b8', 8, 0.5));
    lineOf(q, [[-80, 40], [-30, 22], [10, 30]], [[4, '#c9a0b8', 0.7]], { curved: true });
  }, rot);
}
/** A bottle that glitters. kind 0..3 */
function potion(c, x, y, h, kind, t, dim) {
  const [base, lit] = [['#c04a9c', '#ffd0f4'], ['#5a5ad8', '#d8dcff'], ['#c9a02c', '#fff6b0'], ['#3f9a8c', '#d0fff0']][kind];
  scaled(c, x, y, h / 200, (q) => {
    const shape = kind % 2 ? (p) => p.roundRect(-46, -140, 92, 140, 22) : smooth([[-20, -150, 1], [-24, -120], [-58, -70], [-56, -14], [-40, 0, 1], [40, 0, 1], [56, -14], [58, -70], [24, -120], [20, -150, 1]]);
    form(q, (p) => p.roundRect(-20, -196, 40, 50, 8), '#e8c060', fade(22, -190, -10, -160, '#fffbe0', 0.9));
    body(q, shape, tone(base, '#2a2060', dim * 0.55), fade(-60, -140, 10, -40, tone(lit, base, dim * 0.6), 0.8));
    form(q, (p) => p.arc(0, -66, 25, 0, 7), tone('#fff3cc', '#8a78b0', dim), fade(26, -80, -14, -50, '#ffffff', 0.7));
    lineOf(q, [[-11, -66], [11, -66]], [[8, base]]);
    lineOf(q, [[0, -77], [0, -55]], [[8, base]]);
  });
  for (let i = 0; i < 3; i++) { // glitter
    const shine = Math.max(0, Math.sin(t * 3.1 + i * 2.1 + kind * 1.7)) ** 5;
    if (shine < 0.05) continue;
    const [px, py, r] = [x + h * (0.2 * Math.sin(i * 2.6 + kind) + 0.02), y - h * (0.32 + 0.24 * i), h * 0.11 * shine];
    form(c, [[px, py - r], [px + r * 0.2, py - r * 0.2], [px + r, py], [px + r * 0.2, py + r * 0.2], [px, py + r], [px - r * 0.2, py + r * 0.2], [px - r, py], [px - r * 0.2, py - r * 0.2]], '#fffbe4');
  }
}

// ── the room ──
/** The screen with his film: a figure on one leg, five tests ticked off one after the other. on 0..1 */
function screen(c, t, on, ticks) {
  const { x, y, w, h, bar } = SCREENAT;
  halo(c, x + w / 2, y + h / 2, 620, '#ffe0a8', 0.42 * on, { grain: 0.35 });
  form(c, (q) => q.roundRect(x - 16, y - 16, w + 32, h + bar + 32, 20), '#1c1a52', fade(x + w, y + h + 90, x + w * 0.4, y + h, '#7a62b0', 0.6));
  if (on <= 0) return;
  faded(c, on, (q) => {
    const card = (p) => p.roundRect(x, y, w, h, 10);
    body(q, card, '#1f6a80', fade(x + w, y, x + w * 0.35, y + h, '#f6b45a', 0.95), fade(x, y + h, x + w * 0.45, y + h * 0.3, '#123a6a', 0.9));
    const [fx, fy] = [x + 556, y + 340];
    form(q, circlePts(fx - 4, fy - 176, 126, 70), '#ffe6a4', fade(fx + 80, fy - 280, fx - 60, fy - 90, '#fffbe8', 0.8));
    form(q, (p) => p.ellipse(fx, fy + 4, 104, 13, 0, 0, TAU), '#123a6a');
    // on one leg, arms out, it sways a little
    q.save();
    q.translate(fx, fy);
    q.rotate(0.035 * Math.sin(t * 2.2));
    const ink = '#d0563a';
    const dark = '#173a70';
    form(q, limb([[4, -140], [2, -72], [0, -8]], [24, 17, 12]), dark);
    form(q, limb([[10, -136], [52, -112], [22, -70]], [23, 17, 11]), dark);
    form(q, limb([[-4, -4], [26, -2]], [9, 8]), '#fff1d8');
    form(q, limb([[24, -68], [48, -58]], [9, 8]), '#fff1d8');
    form(q, smooth([[-26, -226], [26, -226], [34, -180], [30, -128], [-24, -128], [-32, -180]]), ink, fade(32, -220, -10, -150, '#ffd0a0', 0.7));
    const wave = 7 * Math.sin(t * 2.2);
    form(q, limb([[-20, -214], [-62, -218 + wave], [-104, -232 + wave * 1.6]], [13, 11, 8]), ink);
    form(q, limb([[20, -214], [62, -218 - wave], [104, -232 - wave * 1.6]], [13, 11, 8]), ink);
    form(q, circlePts(0, -258, 25, 40), '#a8663c');
    form(q, smooth([[-26, -258], [-20, -286], [6, -292], [28, -268], [20, -268], [-14, -270]]), '#e8e4f4');
    q.restore();
    ['If You Can', 'Pass These', '5 Tests, You’re', 'Aging Well'].forEach((line, i) => type(q, line, x + 32, y + 78 + i * 64, { size: 66, color: P.g0, weight: 600 }));
    for (let i = 0; i < 5; i++) {
      const [px, py] = [x + 56 + i * 62, y + h - 44];
      const done = clamp(ticks - i);
      form(q, circlePts(px, py, 23, 40), tone('#2a7a90', '#ffc24e', done));
      if (done > 0) lineOf(q, upTo([[px - 10, py + 1], [px - 2, py + 10], [px + 12, py - 9]], done), [[7, '#1c2a5c']]);
    }
    form(q, circlePts(x + w - 42, y + h - 42, 27, 50), P.g0);
    form(q, [[x + w - 50, y + h - 56], [x + w - 28, y + h - 42], [x + w - 50, y + h - 28]], '#1c1a52');
    type(q, 'VIDEO IN THE DESCRIPTION', x + w / 2 - 16, y + h + bar * 0.62, { size: 34, font: 'sans', weight: 800, sp: 3, align: 'center', color: P.g1 });
  });
}
/** His sign, a plank with lamps behind it. glow 0..1 */
export function plank(c, t, come, glow) {
  const { x, y, w, h } = PLANK;
  const drop = -330 * (1 - come);
  c.save();
  c.translate(0, drop);
  for (const px of [x + 70, x + w - 70]) lineOf(c, [[px, -80 - drop], [px, y + 8]], [[7, '#4a3a78']]);
  halo(c, x + w / 2, y + h / 2, 560, '#ffc870', 0.15 + 0.85 * glow, { grain: 0.35 });
  form(c, (q) => q.roundRect(x + 12, y + 18, w, h, 14), 'rgba(40,20,90,.45)');
  const wood = (q) => q.roundRect(x, y, w, h, 14);
  const lit = step(0.45 + 0.55 * glow);
  body(c, wood, tone('#7a4a54', '#a8623c', lit), fade(x, y - 20, x + w * 0.7, y + h, tone('#c98a6c', '#ffdc9c', lit), 0.85), rim(wood, '#ffeec0', 7, 0.4 + 0.5 * lit));
  for (const v of [0.34, 0.68]) lineOf(c, [[x + 10, y + h * v], [x + w - 10, y + h * v + 3]], [[3, '#6a3a4c', 0.45]]);
  type(c, 'SIMON', x + w / 2, y + 124, { size: 132, align: 'center', color: tone('#f3dfc0', '#fffbe8', glow) });
  type(c, 'LIFE UNLIMITED', x + w / 2 + 3, y + 192, { size: 42, font: 'sans', weight: 800, sp: 7, align: 'center', color: tone('#f3dfc0', '#fffbe8', glow) });
  c.restore();
}
/** A crate, front half (front) or what lies behind it */
function crate(c, { x, w, h }, front, lit) {
  const [a, b, top, low] = [x - w / 2, x + w / 2, TOP - h, TOP + 6];
  if (!front) return form(c, [[a + 26, top - 40], [b - 26, top - 40], [b, top + 10], [a, top + 10]], tone('#241c5c', '#6a3a4c', lit));
  for (const [v, d] of [[0, 54], [60, 54], [120, 62]]) form(c, (q) => q.roundRect(a, top + v, w, d, 5), tone('#3a2c74', '#c07a48', lit), fade(a, top + v, a + w * 0.8, top + v + d, tone('#6a4f9a', '#ffe0a4', lit), 0.8));
  for (const px of [a + 6, b - 34]) form(c, [[px, top - 6], [px + 28, top - 6], [px + 28, low], [px, low]], tone('#2f2468', '#a8623c', lit), fade(px, 0, px + 28, 0, tone('#6a4f9a', '#ffe0a4', lit), 0.7));
  return undefined;
}
/** What he sorts: from where on the table, to where in which crate, which thing */
const SORTED = [
  { from: [700, 818], to: [290, 640], draw: (c, x, y, k) => dumbbell(c, x, y, 190, mix(0, -0.35, k)) },
  { from: [860, 846], to: [410, 650], draw: (c, x, y, k) => shoe(c, x, y, 200, { flip: -1, rot: mix(0, 0.25, k) }) },
  { from: [1030, 806], to: [520, 640], draw: (c, x, y, k) => pillow(c, x, y, 190, mix(0, -0.2, k)) },
  { from: [1170, 846], to: [1420, 700], draw: (c, x, y, k, t) => potion(c, x, y, 210, 0, t, k) },
  { from: [1270, 846], to: [1500, 690], draw: (c, x, y, k, t) => potion(c, x, y, 184, 1, t, k) },
  { from: [1360, 846], to: [1580, 700], draw: (c, x, y, k, t) => potion(c, x, y, 220, 2, t, k) },
  { from: [1450, 846], to: [1650, 692], draw: (c, x, y, k, t) => potion(c, x, y, 180, 3, t, k) },
];
/** Where thing i lies when `go` of its way is done */
const placeOf = (i, go) => { const { from, to } = SORTED[i]; const e = s2(go); return [mix(from[0], to[0], e), mix(from[1], to[1], e) - (i < 3 ? 60 : 130) * Math.sin(Math.PI * e)]; };
/**
 * go = [0..1, …] how far each of the seven things is on its way into its crate, dark 0..1 = the right end of the table lies in shadow, on, ticks = screen, sign 0..1, glow 0..1 = the sign shines,
 * out 0..1 = the pair of shoes has come forward, look −1..1 = where he looks
 */
export function sorting(ctx, t, { go, dark, on, ticks, sign, glow, out, look }) {
  scenery(ctx, 'simon wall', (c) => {
    lay(c, 560, 420, 1150, [[0, '#4a3c98'], [0.35, '#8a64b0'], [0.65, '#d9929a'], [0.88, '#ffc890'], [1, '#ffe8bc']], { base: 0.1, seed: 251 });
    // shelves with books behind him, plants
    for (const y of [250, 452, 640]) form(c, [[850, y], [1130, y], [1130, y + 14], [850, y + 14]], '#5a4392', fade(850, y, 1100, y + 14, '#ffd0a0', 0.7));
    let x = 862;
    for (let i = 0; i < 25; i++) { const h = 96 + 44 * Math.abs(Math.sin(i * 2.3)); const w = 20 + 10 * Math.abs(Math.sin(i * 1.7)); const y = [250, 452, 640][Math.floor(i / 9)]; if (i % 9 === 0) x = 862; form(c, [[x, y - h], [x + w, y - h], [x + w, y], [x, y]], ['#c9772f', '#5a72c4', '#8a5aa8', '#4f8a7c', '#d9a05c', '#a8506c'][i % 6], fade(x, y - h, x + w, y, '#ffe4b0', 0.5)); x += w + 3; }
  });
  faded(ctx, 0.72 * dark, (c) => scenery(c, 'simon shade', (q) => { q.beginPath(); fade(1960, 700, 1130, 640, '#1a1650', 1)(q); }));
  screen(ctx, t, on, ticks);
  plank(ctx, t, sign, glow);
  // Simon
  const [px, py, h] = [968, 1290, 1130];
  personF(ctx, px, py, h, { t, look: LOOK.orange, arms: 'none', turn: look, nod: -0.32 + 0.3 * out, l: 1, r: 0.35 - 0.25 * dark, shade: 0.65 });
  // the table
  scenery(ctx, 'simon table', (c) => {
    form(c, [[-140, DESK.back], [2060, DESK.back], [2060, DESK.front], [-140, DESK.front]], '#a8625c', fade(420, DESK.back - 20, 1300, 900, '#ffe0a8', 0.95), fade(2060, 800, 1300, 760, '#3a2468', 0.8));
    form(c, [[-140, DESK.front], [2060, DESK.front], [2060, 1210], [-140, 1210]], '#5a3a7c', fade(420, DESK.front, 700, 1150, '#c9786c', 0.75), fade(2060, 1100, 1200, 900, '#1f1a58', 0.8));
    lineOf(c, [[-140, DESK.front + 4], [2060, DESK.front + 4]], [[20, '#8a4a5c'], [6, '#fff0c4', 0.9]]);
  });
  blot(ctx, 400, TOP + 4, 300, 24, '#5a2f5c', 0.6);
  blot(ctx, 1560, TOP + 4, 300, 24, '#1a1448', 0.7);
  const shade = 1 - 0.8 * dark;
  crate(ctx, LEFT, false, 1);
  crate(ctx, RIGHT, false, step(shade));
  const lies = go.map((share, i) => ({ i, share, at: placeOf(i, share) }));
  const put = ({ i, share, at }) => { if (i !== 1 || out <= 0) SORTED[i].draw(ctx, ...at, i > 2 ? share * dark : share, t); };
  lies.filter(({ share }) => share > 0.7).forEach(put);
  crate(ctx, LEFT, true, 1);
  crate(ctx, RIGHT, true, step(shade));
  for (const { at, share, i } of lies) if (share <= 0) blot(ctx, at[0] - 6, TOP + 2, 90, 10, i > 2 ? '#2a1c54' : '#5a2f5c', 0.55);
  // his arms push what is on its way; at rest they lie on the table
  const arms = [-1, 1].map((side) => {
    const rest = [px + side * 150, 806];
    // each thing pulls as hard as it is in the middle of its way, so the hand glides from one to the next
    const pulls = lies.filter(({ i }) => (side < 0 ? i < 3 : i > 2)).map(({ share, at }) => [Math.sin(Math.PI * clamp(share * 1.1)), at]);
    const all = pulls.reduce((sum, [pull]) => sum + pull ** 3, 1e-9);
    const goal = [0, 1].map((k) => pulls.reduce((sum, [pull, at]) => sum + pull ** 3 * at[k], 1e-9 * [px + side * 330, 740][k]) / all);
    const reach = s2(Math.max(...pulls.map(([pull]) => pull)));
    return { side, hand: [mix(rest[0], clamp(goal[0] - side * 60, px - 430, px + 430), reach), mix(rest[1], Math.max(goal[1], 590), reach)] };
  });
  lies.filter(({ share }) => share <= 0.7).forEach(put);
  for (const { side, hand } of arms) {
    const shoulder = [px + side * 114, 442];
    const far = Math.hypot(hand[0] - shoulder[0], hand[1] - shoulder[1]);
    const elbow = joint(shoulder, hand, Math.max(204, far * 0.52), Math.max(196, far * 0.51), side < 0 ? -1 : 1);
    handShape(ctx, LOOK.orange, hand[0], hand[1], Math.atan2(hand[1] - elbow[1], hand[0] - elbow[0]), side < 0 ? -1 : 1, 1.1);
    const sleeve = smooth(limb([shoulder, elbow, [mix(hand[0], elbow[0], 0.13), mix(hand[1], elbow[1], 0.13)]], [56, 46, 34], 16));
    const [coat, lit, deep] = LOOK.orange.coat;
    body(ctx, sleeve, coat, fade(shoulder[0] - 80, shoulder[1] - 40, shoulder[0] + 20, elbow[1], lit, side < 0 ? 0.9 : 0.5), fade(elbow[0] + 60, elbow[1] + 70, elbow[0] - 20, elbow[1] - 40, deep, 0.7), rim(sleeve, deep, 10, 0.35));
  }
  if (out > 0) {
    const [sx, sy] = [mix(410, 968, s2(out)), mix(650, 858, s2(out)) - 160 * Math.sin(Math.PI * out)];
    halo(ctx, sx, sy - 80, 330, '#ffe6a8', 0.7 * out, { grain: 0.35 });
    if (out > 0.8) blot(ctx, sx - 12, sy + 2, 190, 18, '#5a2f5c', 0.6);
    pair(ctx, sx, sy, mix(150, 300, s2(out)));
  }
}
