// 2.21, 2.22 · Behind the grass sits a whole crowd at the edge of the runway, wrapped up for the night, and looks up to the lights that circle and cannot land. Then all heads turn to the right at once.
// The world is the one of s2_pebble: the cyan row stands in front of them and lights them from below. s2_closed puts them into the picture.
import { art, blob, clamp, dress, form, limb, memo, mix, mixHex, P, personF, prng, rgba, s2, scaled, sh, trace, W } from '../../../../bausatz/index.mjs';
import { handShape } from '../../../../bausatz/person-parts.mjs';
import { clump } from './s2_pebble.mjs';

const TURN = 2 * Math.PI;
const coat = (base, dark) => [base, '#ffc69c', dark];
/** Who sits there: clothes, hair, what they do (knees = arms round the knees, mug = both hands on a cup, blanket, back = leans back on both hands), how far the head is turned to the left and up while they look at the lights */
const WHO = [
  [dress(coat('#3b429a', '#161a56'), 'light', { hair: '#3a2440' }), 'short', 'knees', -0.72, 2.7],
  [dress(coat('#6a4688', '#281a50'), 'deep', { hair: '#1a1436' }), 'curl', 'mug', -0.55, 2.9],
  [dress(coat('#2a6290', '#0f2c58'), 'tan', { hair: '#2a1c30' }), 'bob', 'blanket', -0.86, 2.5],
  [dress(coat('#5b4fa6', '#231f60'), 'light', { hair: '#7c5560', jaw: 0.92 }), 'bun', 'back', -0.64, 2.8],
  [dress(coat('#2f3a88', '#13174e'), 'brown', { hair: '#17122e', jaw: 1.06 }), 'short', 'mug', -0.95, 2.4],
  [dress(coat('#7c4a80', '#321a48'), 'tan', { hair: '#241a34' }), 'bob', 'knees', -0.5, 3],
  [dress(coat('#3f6aa2', '#17305f'), 'light', { hair: '#b9a9c8' }), 'short', 'blanket', -0.8, 2.6],
  [dress(coat('#4b3d84', '#1c164a'), 'brown', { hair: '#231436', jaw: 0.94 }), 'curl', 'back', -0.9, 2.6],
  [dress(coat('#38589c', '#142a5c'), 'deep', { hair: '#17122e' }), 'short', 'knees', -0.6, 2.9],
];
const STATES = 6;
const [SW, SH] = [470, 590];
const TALL = 620; // px of a standing body in a sprite
const SEAT = 470; // y of the ground under the hips in the sprite
const GROUND = -440; // the same line in the measures of the body

/** The lower half and the arms in front of the body, by what they do. edge(x, wide, side) = the light on the outer side of a limb whose middle is at x: side −1 = the left one, 1 = the right one of a pair */
const POSES = {
  knees(q, look, edge) {
    const cloth = look.legs[0];
    for (const side of [-1, 1]) {
      form(q, limb([[side * 74, -682], [side * 80, -540], [side * 66, -372]], [52, 46, 33], 30), mixHex(cloth, '#6a74d8', 0.4), sh(side * 10, 0, side * 60, 0, mixHex(cloth, '#0c0f3e', 0.6), 0.8), sh(0, -370, 0, -540, P.c2, 0.4), sh(0, -744, 0, -676, '#ffc69c', 0.55), edge(side * 76, 50, side));
      boots(q, side * 66, -352, 1);
    }
    for (const side of [-1, 1]) form(q, limb([[side * 104, -768], [side * 158, -668], [side * 150, -612], [side * 96, -566], [side * -14, -560 - 14 * side]], [36, 37, 34, 29, 24], 44), look.coat[0], sh(side * 40, -520, side * 90, -640, look.coat[2], 0.85), edge(side * 140, 50, side));
    handShape(q, look, -26, -548, Math.PI - 0.1, -1, 0.92, 0);
    handShape(q, look, 30, -574, 0.12, 1, 0.92, 0);
  },
  mug(q, look, edge, n) {
    const cloth = look.legs[0];
    for (const side of [-1, 1]) boots(q, side * 116, -372, 0.92, side);
    for (const side of [1, -1]) { // crossed legs, the left shin lies over the right one
      const leg = [[side * 58, -462], [side * 170, -474], [side * 214, -436], [side * 120, -398], [side * -72, -376]];
      form(q, limb(leg.slice(2), [54, 46, 36], 30), rgba('#080b34', 0.6));
      form(q, limb(leg, [54, 52, 46, 38, 27], 50), mixHex(cloth, '#6a74d8', 0.25), sh(0, -356, 0, -430, mixHex(cloth, '#0c0f3e', 0.5), 0.6), sh(0, -350, 0, -404, P.c2, 0.4), sh(0, -534, 0, -470, '#ffc69c', 0.3), edge(side * 206, 70, side));
    }
    form(q, (d) => { d.moveTo(-29, -700); d.lineTo(29, -700); d.lineTo(24, -632); d.quadraticCurveTo(0, -624, -24, -632); d.closePath(); }, n % 2 ? '#d9cff0' : P.cream, sh(-32, 0, 14, 0, '#7b72b8', 0.85), sh(0, -626, 0, -676, P.c2, 0.6));
    form(q, (d) => d.ellipse(0, -700, 29, 7, 0, 0, TURN), '#5a3a5c');
    for (const side of [-1, 1]) form(q, limb([[side * 104, -768], [side * 154, -652], [side * 136, -606], [side * 86, -622], [side * 42, -654]], [36, 37, 33, 28, 23], 44), look.coat[0], sh(side * 40, -550, side * 90, -640, look.coat[2], 0.85), edge(side * 142, 50, side));
    for (const side of [-1, 1]) handShape(q, look, side * 30, -664, side < 0 ? -0.5 : Math.PI + 0.5, side, 0.95, 0);
  },
  back(q, look, edge) {
    const cloth = look.legs[0];
    for (const side of [-1, 1]) {
      form(q, limb([[side * 104, -768], [side * 168, -650], [side * 196, -540], [side * 206, -462]], [36, 34, 29, 24], 40), look.coat[0], sh(side * 90, -600, side * 170, -640, look.coat[2], 0.75), edge(side * 180, 46, side));
      handShape(q, look, side * 214, -448, side > 0 ? 0.25 : Math.PI - 0.25, side, 0.9, 0);
    }
    for (const side of [-1, 1]) { // the legs lie stretched out towards us
      form(q, limb([[side * 56, -478], [side * 70, -440], [side * 80, -388]], [58, 56, 44], 24), cloth, sh(0, -530, 0, -430, mixHex(cloth, '#0c0f3e', 0.4), 0.7), sh(0, -340, 0, -470, P.c2, 0.5), edge(side * 72, 58, side));
      form(q, (d) => blob(d, [[side * 82 - 34, -330], [side * 84 - 38, -384], [side * 92 - 6, -424], [side * 92 + 32, -384], [side * 82 + 32, -330], [side * 82, -318]], { k: 0.5 }), '#4a3566', sh(0, -314, 0, -390, '#c9f6ff', 0.55), sh(side * 82 - 44, 0, side * 82, 0, '#1d1640', 0.8));
      form(q, limb([[side * 82 - 24, -372], [side * 84, -366], [side * 82 + 24, -372]], [3, 3.4, 3], 10), rgba('#1b1446', 0.7));
    }
  },
  blanket(q, look, edge, n) {
    const tone = n % 4 ? '#7d72ba' : '#8a5c94';
    const dark = n % 4 ? '#2c2870' : '#3a1f58';
    form(q, (d) => blob(d, [[-50, -838], [-126, -800], [-196, -690], [-236, -540], [-254, -372, 1], [-120, -346], [0, -354], [120, -346], [254, -372, 1], [236, -540], [196, -690], [126, -800], [50, -838], [26, -742], [0, -640], [-26, -742]], { k: 0.5 }), tone,
      sh(0, -340, 0, -600, dark, 0.7), sh(-30, -560, 0, -620, dark, 0.7),
      (d) => {
        for (const y of [-440, -536, -640]) form(d, limb([[-280, y + 44], [-130, y - 8], [0, y + 26], [130, y - 8], [280, y + 44]], [6, 7, 7, 7, 6], 40), rgba(mixHex(tone, '#ffffff', 0.35), 0.5));
        for (const [x, y] of [[-120, -560], [96, -580], [-40, -520], [170, -520]]) form(d, limb([[x, y], [x * 1.2, y + 90], [x * 1.3, y + 230]], [3, 14, 8], 20), rgba(dark, 0.45)); // folds
      },
      sh(0, -336, 0, -430, P.c2, 0.7), edge(-210, 90, -1), edge(210, 90, 1));
    form(q, limb([[22, -742], [10, -690], [0, -640], [-6, -520]], [3, 5, 5, 2], 20), rgba(dark, 0.9));
    handShape(q, look, 4, -676, -1.2, 1, 0.9, 0); // it holds the blanket together
  },
};
/** One boot seen from in front, the toe towards us */
function boots(q, x, y, size, side = 0) {
  form(q, (d) => blob(d, [[x - 34 * size + side * 8, y + 30 * size, 1], [x - 36 * size, y], [x - 24 * size, y - 34 * size], [x + 24 * size, y - 34 * size], [x + 36 * size, y], [x + 34 * size + side * 8, y + 30 * size, 1], [x, y + 36 * size]], { k: 0.5 }), '#4a3566', sh(0, y + 40 * size, 0, y - 20 * size, '#bfefff', 0.5), sh(x - 40 * size, 0, x, 0, '#1d1640', 0.6));
}

/** One of them, painted once for every position of the head: state 0 = looks up to the lights … STATES = looks to the right. lit = the light of the X on them, level 0 near the lamps … 2 far back in the dark */
export const seated = (n, state, lit, level) => art(`watcher ${n} ${state} ${lit} ${level}`, SW, SH, (c) => {
  const [look, hair, pose, left, high] = WHO[n];
  const share = s2(state / STATES);
  const foot = SEAT - (GROUND * TALL) / 1000;
  const edge = (x, wide, side) => side === (lit ? 1 : -1) && sh(x + side * wide, 0, x - side * 0.1 * wide, 0, lit ? '#ffd9a0' : '#ffc69c', lit ? 1 : 0.8); // the light comes from the lights in the sky on the left, later from the X on the right
  c.save();
  c.beginPath();
  c.rect(0, 0, SW, SEAT + 8);
  c.clip();
  personF(c, SW / 2, foot, TALL, { look, hair, turn: mix(left, 0.94, share), nod: mix(high, 0.5, share), arms: 'none', l: lit ? 0.1 : 1, r: lit ? 1.15 : 0.1, shade: 0.75 });
  c.restore();
  scaled(c, SW / 2, foot, TALL / 1000, (q) => {
    form(q, (d) => blob(d, [[-136, -432], [-146, -480], [-112, -530, 1], [112, -530, 1], [146, -480], [136, -432], [0, -414]], { k: 0.5 }), look.coat[2]); // the coat spreads on the ground
    POSES[pose](q, look, edge, n);
  });
  // the lamps in front of them shine up from below; far back it is night
  c.globalCompositeOperation = 'source-atop';
  form(c, (q) => q.rect(0, 0, SW, SH), null, sh(0, SH, 0, SEAT - 190, P.c2, [0.62, 0.4, 0.22][level] * (lit ? 0.7 : 1), 1.3));
  if (level > 0) form(c, (q) => q.rect(0, 0, SW, SH), rgba('#17195e', [0, 0.3, 0.52][level]));
}, [1, 0.62, 0.34][level]);

const ROWS = [4.05, 4.8, 5.7, 6.75, 8.05, 9.6, 11.5, 14, 17.2, 21.5];
const LEVEL = [0, 0, 1, 1, 1, 2, 2, 2, 2, 2];
/** Where the meadow ends on the right, and how high the slope is there */
const endOf = (z) => -1.05 - 0.115 * (z - 2.2);
const slope = (x, z) => 0.165 * Math.max(0, z - 3.2) * clamp((endOf(z) - x + 0.3) / 2.6);
const everybody = () => memo('the people behind the row', () => {
  const random = prng(221);
  let last = -1;
  return ROWS.map((z, row) => {
    const list = [];
    const step = 0.92 + 0.018 * z;
    for (let x = endOf(z) - 0.32 - 0.5 * random(); x > -5.4 - 1.05 * z; x -= step * (0.86 + 0.34 * random())) {
      let n = Math.floor(random() * WHO.length);
      if (n === last) n = (n + 4) % WHO.length;
      last = n;
      list.push({ x, z: z + 0.22 * (random() - 0.5), n, high: 0.95 + 0.12 * random(), late: 0.13 * random(), phase: 7 * random() });
    }
    return { z, row, list };
  }).toReversed();
});

/** The slope with everybody on it, from the back to the front. turned(late) 0..1 = how far their heads have turned to the right, late = seconds one of them is behind the others, glow 0..1 = light of the X on them, up 0..1 = how far they have come up from behind the high grass while the camera rises */
export function watchers(ctx, lens, t, { turned = () => 0, glow = 0, up = 1 } = {}) {
  const see = ([x, y, z]) => lens([x, y - 0.1 * z * (1 - up), z]);
  const edge = Array.from({ length: 13 }, (_, i) => lens([mix(-26, -1.05, (i / 12) ** 0.5), 0, 2.2])).filter((point) => point[3] > 0.2).map((point) => point.slice(0, 2)); // where the meadow begins: the ground of nobody reaches further towards us
  ctx.save();
  if (up < 1 && edge.length > 1) { // while they come up nobody shows below the meadow
    ctx.beginPath();
    trace(ctx, [...edge, [edge.at(-1)[0], -90], [edge[0][0], -90]]);
    ctx.clip();
  }
  for (const { z, row, list } of everybody()) {
    // the ground of this row: it covers the row behind it
    const line = Array.from({ length: 25 }, (_, i) => { const x = mix(endOf(z) + 0.2, -7 - 1.5 * z, (i / 24) ** 1.4); return see([x, slope(x, z + 0.3), z + 0.3]); }).filter((point) => point[3] > 0.2).map((point) => point.slice(0, 2));
    if (line.length > 2 && edge.length > 1) {
      const top = Math.min(...line.map((point) => point[1]));
      form(ctx, [...line, ...edge], mixHex('#20276f', '#17185a', row / 9), sh(0, top + 260, 0, top - 20, '#3f3c92', 0.6));
      const step = 0.26 + 0.035 * z;
      for (let i = 0, x = endOf(z) + 0.1; x > -5.6 - 1.05 * z; x -= step, i++) clump(ctx, see, t, [x, slope(x, z + 0.3) - 0.03, z + 0.3], 0.2 + 0.05 * Math.sin(4.1 * i + row), (i + row) % 4, 'back', { flip: i % 2 === 0 });
    }
    for (const one of list) {
      const [x, y, k] = see([one.x, slope(one.x, one.z), one.z]);
      const size = (1.76 * one.high * k) / TALL;
      if (x < -SW * size || x > W + SW * size) continue;
      const state = Math.round(STATES * clamp(turned(one.late)));
      const at = [x - (SW / 2) * size, y - SEAT * size + 0.006 * k * Math.sin(1.5 * t + one.phase), SW * size, SH * size];
      form(ctx, (c) => c.ellipse(x, y + 26 * size, 190 * size, 44 * size, 0, 0, TURN), rgba('#0a0c3a', 0.55));
      ctx.drawImage(seated(one.n, state, 0, LEVEL[row]), ...at);
      if (glow > 0 && row < 6) {
        ctx.save();
        ctx.globalAlpha *= glow;
        ctx.drawImage(seated(one.n, state, 1, LEVEL[row]), ...at);
        ctx.restore();
      }
    }
  }
  ctx.restore();
}
