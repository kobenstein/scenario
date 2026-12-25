// 2.43 · Where on Earth do you get a star? In a hardware store everything has its round bin in the wall: screws, bulbs, pipes. The largest bin is empty. You shine into it, and then up to its sign: STARS.
// The cradle of 2.42 becomes this bin at the same place: its middle lies at (950, 540), its hole reaches 330 px from there, as the ring of steel in 3.01 does right after the break.
// The wall is painted in px, what lies deeper than the wall in metres as in s2_socket.mjs (164.8 px each).
import { art, clamp, form, glide, H, halo, limb, lin, memo, mix, P, personF, prng, rgba, s2, scaled, sh, spline, trace, type, W, xo } from '../../../../bausatz/index.mjs';
import { aim } from '../../../../bausatz/hands.mjs';
import { eye } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { hoop } from './ring.mjs';
import { cradle, sign, signAngle, SOCKET, socketPlan, standing, workLamp } from './s2_socket.mjs';
import { fullArm, gripAround } from './s3_teile.mjs';

const TURN = 2 * Math.PI;
const PX = SOCKET.lens / SOCKET.near; // px per metre on the wall
const BIG = { x: 950, y: 540, r: 330, rim: 404 };
const SMALL = { r: 113, rim: 136 };
const WOOD = { base: '#c27c4e', lit: '#ffe2b4', dark: '#5a2b52', deep: '#2c1a52' };
/** The bins in the wall. what is in them, their sign */
const BINS = [
  { x: 184, y: 200, what: 'screws', label: 'SCREWS' }, { x: 480, y: 190, what: 'bulbs', label: 'BULBS' }, { x: 322, y: 590, what: 'pipes', label: 'PIPES' },
  { x: 108, y: 926, what: 'nuts' }, { x: 498, y: 938, what: 'rope' },
  { x: 1444, y: 170, what: 'rope' }, { x: 1752, y: 214, what: 'nuts' }, { x: 1600, y: 560, what: 'screws' }, { x: 1812, y: 880, what: 'pipes' },
];

/** When what happens */
export function storePlan(s) {
  const [row, hold] = [timesOf(s, '2.43', '3.01'), socketPlan(s)];
  const star = row.w('star');
  return { a: row.a, earth: row.w('Earth'), get: row.w('get'), star, turn: row.a - 0.3, hold };
}

// ── what lies in the bins ──
function screw(c, x, y, angle, size, brass, front) {
  const [base, lit, dark] = brass ? ['#e2a650', '#fff0c4', '#8a4a38'] : ['#aab2ee', '#ffffff', '#4b4fa6'];
  scaled(c, x, y, size, (q) => {
    if (front) { // we look at its head
      form(q, (p) => p.arc(0, 0, 15, 0, TURN), base, sh(14, 14, -2, -2, dark, 0.9), sh(-14, -14, 0, 0, lit, 0.9));
      form(q, (p) => { p.rect(-10, -2.4, 20, 4.8); p.rect(-2.4, -10, 4.8, 20); }, dark);
      return;
    }
    form(q, [[-4.6, 0], [4.6, 0], [4, 46], [0, 62], [-4, 46]], base, sh(5, 0, -2, 0, dark, 0.9));
    for (let i = 0; i < 7; i++) form(q, [[-6, 12 + 6.4 * i], [6, 8 + 6.4 * i], [6, 10.4 + 6.4 * i], [-6, 14.4 + 6.4 * i]], i % 2 ? lit : base, sh(6, 0, -1, 0, dark, 0.8));
    form(q, (p) => { p.moveTo(-14, -1); p.quadraticCurveTo(-13, -11, 0, -11); p.quadraticCurveTo(13, -11, 14, -1); p.lineTo(4.6, 5); p.lineTo(-4.6, 5); p.closePath(); }, base, sh(14, 0, -2, -3, dark, 0.9), sh(-13, -9, 0, -2, lit, 0.9));
  }, angle);
}
/** A small bulb, the middle of its glass at (x, y), its thread points along `angle` (0 = down) */
function smallBulb(c, x, y, angle, size, lit = 0) {
  scaled(c, x, y, size, (q) => {
    form(q, (p) => p.roundRect(-13, 36, 26, 27, 5), '#e0a04e', sh(13, 0, -5, 0, '#7a3b3c', 0.95), sh(-13, 0, -3, 0, '#fff0c0', 0.8));
    for (let i = 0; i < 3; i++) form(q, [[-13.5, 42 + 7 * i], [13.5, 39 + 7 * i], [13.5, 41.4 + 7 * i], [-13.5, 44.4 + 7 * i]], rgba('#6a3038', 0.8));
    form(q, (p) => p.ellipse(0, 64, 6, 4, 0, 0, TURN), '#4a2b62');
    form(q, (p) => { p.moveTo(-13, 38); p.bezierCurveTo(-15, 22, -34, 18, -34, -6); p.bezierCurveTo(-34, -46, 34, -46, 34, -6); p.bezierCurveTo(34, 18, 15, 22, 13, 38); p.closePath(); }, lit ? '#ffdf94' : '#e9cfd6', sh(26, 30, -10, -6, lit ? '#ff9f48' : '#8f63a4', 0.9), sh(-30, -34, 0, -4, '#fffaf0', 0.95));
    form(q, limb([[-7, 34], [-9, 6], [-4, -6], [0, 2], [4, -6], [9, 6], [7, 34]], [1.4, 1.3, 1.6, 1.6, 1.6, 1.3, 1.4], 30), lit ? '#fffdf0' : '#8a4a52');
    form(q, limb([[-22, -16], [-15, -28], [-4, -33]], [1, 3.4, 1], 12), rgba('#ffffff', 0.9));
  }, angle);
}
const heap = (seed, count, r, make) => { // from the back at the top to the front at the bottom
  const random = prng(seed);
  return Array.from({ length: count }, () => ({ x: (2 * random() - 1) * r, y: -0.42 * r + 1.5 * r * random(), turn: TURN * random(), kind: random(), grow: random() })).sort((one, other) => one.y - other.y).forEach(make);
};
const FILL = {
  screws: (c, r, seed) => heap(4310 + seed, 46, r, ({ x, y, turn, kind, grow }) => screw(c, x, y, turn, 1 + 0.35 * grow, kind < 0.45, kind > 0.8 || kind < 0.12)),
  nuts: (c, r, seed) => heap(4330 + seed, 74, r, ({ x, y, turn, kind, grow }) => {
    const [base, lit, dark] = kind < 0.4 ? ['#d99a4c', '#ffe8b8', '#7c4038'] : ['#8e97e2', '#eef0ff', '#3b3f94'];
    const size = 21 + 9 * grow;
    const six = (radius) => Array.from({ length: 6 }, (_, i) => [x + radius * Math.cos(turn + (i * TURN) / 6), y + 0.86 * radius * Math.sin(turn + (i * TURN) / 6)]);
    form(c, (q) => { trace(q, six(size)); q.moveTo(x + 0.5 * size, y); q.arc(x, y, 0.5 * size, TURN, 0, true); }, base, sh(x + size, y + size, x - 0.2 * size, y - 0.2 * size, dark, 0.95), sh(x - size, y - size, x, y, lit, 0.85));
  }),
  pipes: (c, r) => {
    const step = 0.5 * r;
    for (let row = -2; row <= 2; row++) for (let i = -3; i <= 3; i++) {
      const [x, y] = [(i + (row % 2 ? 0.5 : 0)) * step, row * step * 0.87 + 4];
      const [base, lit, dark] = [['#dd8f5c', '#ffe6c2', '#7a3646'], ['#93a0ea', '#f4f6ff', '#3d429a'], ['#5fb2cc', '#e6fbff', '#22597e']][Math.abs(i * 2 + row * 3 + 6) % 3];
      const out = step * 0.485;
      form(c, (q) => q.arc(x, y, out, 0, TURN), base, sh(x + out, y + out, x - 0.1 * out, y - 0.1 * out, dark, 0.95), sh(x - out, y - out, x - 0.1 * out, y - 0.1 * out, lit, 0.95));
      form(c, (q) => q.arc(x, y, 0.68 * out, 0, TURN), '#1b1350', sh(x + 0.8 * out, y + 0.8 * out, x, y, base, 0.75));
    }
  },
  bulbs: (c) => {
    for (const [x, y, angle, size, lit] of [[-58, -30, 2.5, 0.92], [52, -36, -2.7, 0.92], [-4, -44, 0.3, 0.98], [-88, 34, -1.9, 1], [92, 30, 1.7, 1], [4, 30, 0.5, 1.14, 1], [-52, 84, -0.7, 1.08], [58, 88, 0.9, 1.08], [6, 116, -1.5, 1.05]]) smallBulb(c, x, y, angle, size, lit);
  },
  rope: (c, r) => { // a coil, four times round
    const thick = 0.215 * r;
    for (let i = 3; i >= 0; i--) {
      const middle = (0.87 - 0.235 * i) * r;
      form(c, hoop(0, 0, middle + thick / 2, Math.max(1, middle - thick / 2)), '#d6a878', sh(r, r, -0.1 * r, -0.1 * r, '#6a3a5c', 0.9), sh(-r, -r, 0, 0, '#fff0d0', 0.7));
      const at = (radius, a) => [radius * Math.cos(a), radius * Math.sin(a)];
      const count = Math.max(6, Math.round((TURN * middle) / (0.6 * thick)));
      for (let n = 0; n < count; n++) {
        const a = (n / count) * TURN;
        form(c, limb([at(middle - 0.5 * thick, a), at(middle, a + (0.3 * thick) / middle), at(middle + 0.5 * thick, a + (0.85 * thick) / middle)], [0.8, 2.3, 0.8], 8), rgba('#6d3b58', 0.85));
      }
    }
  },
};
/** The loose end of the rope hangs out of its bin */
function ropeEnd(c, x, y, r) {
  const way = spline([[0.28 * r, 0.42 * r], [0.62 * r, 0.6 * r], [0.94 * r, 0.86 * r], [1.02 * r, 1.4 * r], [0.93 * r, 1.95 * r]].map(([a, b]) => [x + a, y + b]), 40);
  form(c, limb(way.map(([a, b]) => [a + 9, b + 9]), [10, 10], 40), rgba('#1c1042', 0.5));
  form(c, limb(way, [11, 11, 10.5], 40), '#dcb084', sh(x + r + 14, y, x + 0.8 * r, y, '#6a3a5c', 0.8));
  for (let i = 2; i < 39; i += 2) {
    const [[ax, ay], [bx, by]] = [way[i - 1], way[i + 1]];
    const long = Math.hypot(bx - ax, by - ay) || 1;
    const [dx, dy] = [(bx - ax) / long, (by - ay) / long];
    const [mx, my] = way[i];
    form(c, limb([[mx - 10 * dy - 5 * dx, my + 10 * dx - 5 * dy], [mx, my], [mx + 10 * dy + 5 * dx, my - 10 * dx + 5 * dy]], [0.7, 2, 0.7], 6), rgba('#6d3b58', 0.85));
  }
}
/** The turned rim of a bin and the shadow it throws into the hole */
function rimOf(c, x, y, r, rim) {
  const wide = rim - r;
  form(c, hoop(x, y, rim + 0.16 * wide, rim - 2), rgba('#1c1042', 0.55));
  form(c, hoop(x, y, rim, r), WOOD.base, sh(x + 0.75 * rim, y + 0.75 * rim, x - 0.1 * rim, y - 0.1 * rim, WOOD.dark, 0.95), sh(x - 0.8 * rim, y - 0.8 * rim, x + 0.1 * rim, y + 0.1 * rim, WOOD.lit, 0.9));
  form(c, hoop(x, y, r + 0.62 * wide, r + 0.52 * wide), rgba(WOOD.dark, 0.65));
  form(c, hoop(x, y, r + 0.16 * wide, r), '#ffd6a0', sh(x - 0.7 * r, y - 0.7 * r, x + 0.3 * r, y + 0.3 * r, WOOD.dark, 0.95));
}
function plateOf(c, x, y, text, size) {
  const [wide, high] = [0.7 * size * text.length + 34, 1.5 * size];
  form(c, (q) => q.roundRect(x - wide / 2 + 5, y - high / 2 + 8, wide, high, 7), rgba('#1c1042', 0.5));
  form(c, (q) => q.roundRect(x - wide / 2, y - high / 2, wide, high, 7), '#fbf2de', sh(x + wide / 2, y + high / 2, x - 0.1 * wide, y, '#b795b0', 0.6));
  for (const side of [-1, 1]) form(c, (q) => q.arc(x + side * (wide / 2 - 11), y, 3.4, 0, TURN), '#8a5a72');
  type(c, text, x, y + 0.335 * size, { size, weight: 700, sp: 0.03 * size, color: '#33287c', align: 'center' });
}
/** The wall with everything that never moves. 60 px more on every side */
const wall = () => art('wall of the hardware store', W + 120, H + 120, (c) => {
  c.translate(60, 60);
  const random = prng(4300);
  form(c, (q) => q.rect(-60, -60, W + 120, H + 120), '#3a2768');
  for (let x = -60, i = 0; x < W + 60; i++) { // boards
    const wide = 118 + 46 * random();
    form(c, (q) => q.rect(x, -60, wide, H + 120), ['#40296e', '#362463', '#452d72'][i % 3]);
    for (let n = 0; n < 7; n++) { const gx = x + wide * (0.1 + 0.8 * random()); const gy = -60 + (H + 60) * random(); form(c, limb([[gx, gy], [gx + 5, gy + 110], [gx - 2, gy + 240 + 160 * random()]], [1, 2.2, 0.8], 14), rgba('#20144c', 0.55)); }
    form(c, (q) => q.rect(x + wide - 4, -60, 4, H + 120), '#1e1348');
    form(c, (q) => q.rect(x, -60, 2.4, H + 120), rgba('#e8a08c', 0.28));
    x += wide;
  }
  const soft = { op: 'source-atop', grain: 0.14 };
  halo(c, 330, 250, 1150, '#8f3f62', 0.85, soft);
  halo(c, 330, 230, 760, '#d2703c', 0.75, soft);
  halo(c, 330, 170, 430, '#ffb45e', 0.6, soft);
  for (const [n, { x, y, what, label }] of BINS.entries()) {
    form(c, (q) => q.arc(x, y, SMALL.r + 2, 0, TURN), WOOD.deep);
    c.save();
    c.beginPath();
    c.arc(x, y, SMALL.r, 0, TURN);
    c.clip();
    c.translate(x, y);
    FILL[what](c, SMALL.r, n);
    c.restore();
    form(c, (q) => q.arc(x, y, SMALL.r + 1, 0, TURN), null, sh(x - SMALL.r, y - SMALL.r, x - 0.3 * SMALL.r, y - 0.42 * SMALL.r, '#170d3c', 0.95));
    if (what === 'bulbs') halo(c, x + 4, y + 26, 130, '#ffb350', 0.7, { grain: 0.1 });
    rimOf(c, x, y, SMALL.r, SMALL.rim);
    if (what === 'rope') ropeEnd(c, x, y, SMALL.r);
    if (x > 900) form(c, (q) => q.arc(x, y, SMALL.rim, 0, TURN), rgba('#251a5c', 0.42));
    if (label) plateOf(c, x, y + SMALL.rim + 22, label, 40);
  }
  form(c, (q) => q.rect(-60, -60, W + 120, H + 120), null, sh(W + 60, 1140, 1180, 500, '#140c3e', 0.85), sh(0, H + 60, 0, 850, '#140c3e', 0.9), sh(-60, 0, 90, 60, '#140c3e', 0.55));
});

// ── the empty one ──
const DEEP = 1.5; // metres to its back
const CRUMBS = () => memo('star dust in the empty bin', () => {
  const random = prng(4320);
  return Array.from({ length: 26 }, () => ({ round: 0.5 * Math.PI + (random() - 0.5) * 1.15, z: 0.12 + 0.8 * random(), size: 1.8 + 3.6 * random() ** 2, phase: 7 * random() }));
});
const glint = (c, x, y, r) => form(c, (q) => { q.moveTo(x, y - r); q.quadraticCurveTo(x, y, x + r, y); q.quadraticCurveTo(x, y, x, y + r); q.quadraticCurveTo(x, y, x - r, y); q.quadraticCurveTo(x, y, x, y - r); }, '#fff4cc');
const rounded = (to, z, count = 64) => Array.from({ length: count }, (_, i) => to([2 * Math.cos((i / count) * TURN), 2 * Math.sin((i / count) * TURN), z]));
/** The empty bin. to = the camera, spot = [x, y] of your light on its back, on 0..1 = how bright it is, ambient 0..1 = light of the store */
function emptyBin(ctx, to, t, { spot, on, ambient = 1, spider }) {
  const [mouth, back] = [rounded(to, 0), rounded(to, DEEP)];
  const [cx, cy, k] = to([0, 0, DEEP]);
  form(ctx, mouth, '#2a1c5e', sh(cx + 330, cy + 330, cx + 40, cy + 40, '#a8566a', 0.75 * ambient), sh(cx - 320, cy - 320, cx - 60, cy - 60, '#120a38', 0.95));
  for (let i = 0; i < 40; i++) { // the staves run towards the back
    const a = (i / 40) * TURN;
    const [p, q] = [mouth, back].map((_, n) => to([2 * Math.cos(a), 2 * Math.sin(a), n * DEEP]));
    form(ctx, limb([p.slice(0, 2), q.slice(0, 2)], [1.8, 1.1], 3), rgba('#140b3c', 0.75));
  }
  ctx.save();
  ctx.beginPath();
  trace(ctx, back);
  ctx.clip();
  ctx.fillStyle = '#20164f';
  ctx.fillRect(cx - 2.1 * k, cy - 2.1 * k, 4.2 * k, 4.2 * k);
  halo(ctx, cx + 60, cy + 90, 330, '#4a2f78', 0.8 * ambient, { op: 'source-over', grain: 0.14 });
  if (on > 0) {
    halo(ctx, ...spot, 260, '#a5524e', 0.8 * on, { op: 'source-over', grain: 0.14 });
    halo(ctx, ...spot, 176, '#ffb868', 0.95 * on, { op: 'source-over', grain: 0.12 });
    halo(ctx, ...spot, 92, '#fff0c8', 0.85 * on, { op: 'source-over', grain: 0.08 });
  }
  for (const x of [-1.62, -1.06, -0.48, 0.12, 0.66, 1.24, 1.76]) form(ctx, limb([to([x, 2.1, DEEP]).slice(0, 2), to([x + 0.02, -2.1, DEEP]).slice(0, 2)], [2.6, 2.6], 3), rgba('#120a36', 0.8));
  for (const [x, y] of [[-1.34, 0.9], [0.4, 1.3], [0.92, -1.2], [-0.8, -1.36]]) { const [nx, ny] = to([x, y, DEEP]); form(ctx, (c) => c.arc(nx, ny, 4, 0, TURN), rgba('#120a36', 0.9)); }
  ctx.restore();
  // an old cobweb in the corner: nobody has taken a star out of here for a long time
  const near = 1 - clamp(Math.hypot(spot[0] - 760, spot[1] - 380) / 330);
  const thread = rgba('#dcd8ff', 0.28 + 0.6 * near * on);
  const knot = to([-1.5, 1.32, 0.16]);
  const ends = [2.0, 2.24, 2.48, 2.72, 2.98, 3.2, 3.42].map((a, i) => { const reach = i === 0 || i === 6 ? 1.99 : 1.9; return [a, reach]; });
  const web = (share, i) => { // from the knot in the rim outwards into the hole
    const angle = -1.02 + i * 0.32;
    const far = 1.02 + 0.12 * Math.sin(i * 2.3);
    return to([-1.5 + share * far * Math.cos(angle), 1.32 + share * far * Math.sin(angle), 0.16]);
  };
  for (let i = 0; i < ends.length; i++) form(ctx, limb([knot, web(0.5, i), web(1, i)].map(([x, y]) => [x, y]), [1.1, 0.9, 0.7], 6), thread);
  for (const share of [0.28, 0.46, 0.64, 0.82, 0.96]) for (let i = 0; i < ends.length - 1; i++) {
    const [[ax, ay], [bx, by]] = [web(share, i), web(share, i + 1)];
    form(ctx, limb([[ax, ay], [mix((ax + bx) / 2, knot[0], 0.1), mix((ay + by) / 2, knot[1], 0.1)], [bx, by]], [0.8, 0.7, 0.8], 8), thread);
  }
  // what is left of the stars: a little dust
  for (const { round, z, size, phase } of CRUMBS()) {
    const [x, y] = to([1.985 * Math.cos(round), -1.985 * Math.sin(round), z]);
    const shine = 0.35 + 0.65 * clamp(0.5 + 0.8 * Math.sin(2.6 * t + phase));
    halo(ctx, x, y, 5 * size, '#ffb850', 0.55 * shine, { grain: 0 });
    glint(ctx, x, y, size * (0.8 + 1.1 * shine));
  }
  if (spider > 0) {
    const [sx, sy] = [cx + 128 + 7 * Math.sin(1.9 * t), mix(236, 452, spider)];
    form(ctx, limb([[cx + 128, 214], [sx, sy - 12]], [0.9, 0.9], 4), rgba('#dcd8ff', 0.7));
    const kick = Math.sin(9 * t);
    for (const side of [-1, 1]) for (let i = 0; i < 4; i++) {
      const [x, y] = [sx + side * (17 + 4 * Math.abs(1.5 - i)), sy - 12 + 9 * i + 2 * kick * (i % 2 ? 1 : -1)];
      form(ctx, limb([[sx + side * 4, sy + 3 * (i - 1.5)], [sx + side * 14, sy - 13 + 7 * i], [x + side * 3, y + 6]], [1.9, 1.7, 0.8], 8), '#8a7cc8');
    }
    form(ctx, (c) => c.ellipse(sx, sy + 7, 9.5, 12, 0, 0, TURN), '#a596dc', sh(sx + 9, sy + 18, sx - 2, sy + 2, '#3a2a78', 0.9));
    form(ctx, (c) => c.arc(sx, sy - 7, 6.4, 0, TURN), '#b9abea', sh(sx + 6, sy, sx - 2, sy - 8, '#3a2a78', 0.8));
  }
}

// ── you with the torch ──
const YOU = { x: 1530, foot: 2130, h: 1700 };
/** Where the light falls: it wanders about in the empty bin, then up to the sign */
const spotAt = (t, q) => {
  const [x, y] = glide(t, [[q.a + 0.1, [1010, 660]], [q.a + 0.5, [820, 470]], [q.get - 0.06, [930, 640]], [q.star - 0.05, [950, 128]]]);
  const calm = 1 + smooth(q.star, q.star + 0.3, t);
  return [x + (9 / calm) * Math.sin(3.1 * t), y + (6 / calm) * Math.sin(4.3 * t + 1)];
};
function handWithTorch(ctx, t, spot, part) {
  const unit = YOU.h / 1000;
  const size = 118 * unit;
  const hold = [1210 + 3 * Math.sin(1.7 * t), 726 + 3 * Math.sin(2.3 * t)];
  const bar = Math.atan2(spot[1] - hold[1], spot[0] - hold[0]);
  const shoulder = [YOU.x - 188, YOU.foot - 0.76 * YOU.h];
  const elbow = [1338, 968];
  const fore = Math.atan2(hold[1] - elbow[1], hold[0] - elbow[0]);
  const how = { ...gripAround('left', fore, bar, { name: 'torch' }), t };
  const palm = aim(hold, 'grip', size, how);
  const [dx, dy] = [Math.cos(bar), Math.sin(bar)];
  const at = (along, aside = 0) => [hold[0] + along * dx - aside * dy, hold[1] + along * dy + aside * dx];
  if (part === 'glass') return at(112);
  const arm = (only) => scaled(ctx, 0, 0, unit, (c) => fullArm(c, CAST.you, shoulder.map((v) => v / unit), palm.map((v) => v / unit), { ...how, only: only === 'behind' ? 'behind' : undefined }, { elbow: elbow.map((v) => v / unit), sun: [-0.7, -0.6], shine: 0.95, rim: 0.2, shade: 0.8, part: only === 'behind' ? 'all' : 'front' }));
  arm('behind');
  form(ctx, limb([at(-74), at(0), at(66)], [15, 17, 17], 8), '#3a3f9c', sh(...at(0, 18), ...at(0, -4), '#14144e', 0.9), sh(...at(0, -18), ...at(0, 0), '#a9b2ff', 0.9));
  form(ctx, [at(60, -17), at(88, -29), at(112, -31), at(112, 31), at(88, 29), at(60, 17)], '#5560bc', sh(...at(90, 30), ...at(90, -6), '#14144e', 0.9), sh(...at(90, -31), ...at(90, 0), '#c9d3ff', 0.95));
  form(ctx, limb([at(84, -28), at(84, 28)], [3, 3], 3), P.g2);
  arm('front');
  return at(112);
}
function beam(ctx, from, spot, on) {
  if (on <= 0) return;
  const [dx, dy] = [spot[0] - from[0], spot[1] - from[1]];
  const long = Math.hypot(dx, dy);
  const [nx, ny] = [-dy / long, dx / long];
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const layers = 14;
  for (let i = 0; i < layers; i++) { // many thin layers, so that the light has no edge
    const [near, far] = [28 - (18 * i) / layers, 122 - (88 * i) / layers];
    const g = ctx.createLinearGradient(...from, ...spot);
    g.addColorStop(0, rgba('#ffd08a', 0.062 * on));
    g.addColorStop(0.7, rgba('#ff9f58', 0.034 * on));
    g.addColorStop(1, rgba('#ff9f58', 0.004 * on));
    ctx.fillStyle = g;
    ctx.beginPath();
    trace(ctx, [[from[0] + nx * near, from[1] + ny * near], [spot[0] + nx * far, spot[1] + ny * far], [spot[0] - nx * far, spot[1] - ny * far], [from[0] - nx * near, from[1] - ny * near]]);
    ctx.fill();
  }
  ctx.restore();
  halo(ctx, ...from, 62, '#ffd894', 0.95 * on, { grain: 0 });
}
const you = (ctx, t, q) => {
  const up = s2(lin(q.star - 0.3, q.star + 0.06, t));
  personF(ctx, YOU.x, YOU.foot, YOU.h, { t, back: 1, arms: 'none', short: 1, look: CAST.you, hair: 'short', lean: -34 - 6 * Math.sin(1.1 * t), turn: mix(-0.42, -0.3, up), away: 0.92, nod: mix(-0.35, 1.05, up), l: 0.95, r: 0.12, shade: 0.8 });
};

/** Where the sign of the bin hangs, which side it shows and how much light falls on it */
function signAt(t, q) {
  const rise = s2(lin(q.turn, q.turn + 0.46, t));
  const lit = smooth(q.star - 0.14, q.star + 0.02, t);
  const angle = t < q.turn ? signAngle(t, q.hold) : signAngle(q.turn, q.hold) + (TURN - signAngle(q.turn, q.hold)) * rise + 0.05 * Math.sin(2.3 * (t - q.turn)) * Math.exp(-0.6 * (t - q.turn)) + 0.12 * Math.exp(-5 * Math.max(0, t - q.star)) * Math.sin(9 * Math.max(0, t - q.star));
  return { angle, place: { y: mix(0.2, 2.475, rise), from: mix(1.74, 4.2, rise), size: mix(1, 0.74, rise), light: mix(mix(1, 0.24, smooth(0.1, 0.7, rise)), 1, lit), word: angle > 1.5 * Math.PI ? lit : 1 } };
}

/** The camera: it goes a little to the left, so that we look round the edge of the hole, and comes slowly nearer. The wall itself does not move sideways */
function storeLens(t, q) {
  const [aside, near] = [0.3 * (1 - xo(lin(q.a - 0.2, q.a + 2, t))), SOCKET.near - 0.24 * s2(lin(q.a + 0.2, q.a + 2.7, t))];
  return eye({ at: [aside, 0, -near], f: SOCKET.lens, cx: BIG.x + (aside * SOCKET.lens) / near, cy: BIG.y, near: 0.2 });
}
/** 2.43. bare: without the sign, for the passage */
export function storePicture(ctx, t, s, { bare = false } = {}) {
  const q = storePlan(s);
  const see = storeLens(t, q);
  const [wx, wy, k] = see([0, 0, 0]);
  const m = k / PX;
  const spot = spotAt(t, q);
  const on = smooth(q.a + 0.06, q.a + 0.2, t);
  const up = smooth(q.star - 0.3, q.star - 0.05, t);
  scaled(ctx, wx, wy, m, (c) => c.drawImage(wall(), -BIG.x - 60, -BIG.y - 60));
  halo(ctx, 330 + 34 * Math.sin(1.3 * t), 120, 620, '#ff9a4a', 0.2, { op: 'screen', grain: 0.1 }); // the lamp above them swings a little
  emptyBin(ctx, see, t, { spot, on: on * (1 - up), spider: smooth(q.get - 0.2, q.star + 1.2, t) });
  scaled(ctx, wx, wy, m, (c) => rimOf(c, 0, 0, BIG.r, BIG.rim));
  if (up > 0) halo(ctx, spot[0], spot[1], 350, '#ffb055', 0.6 * up * on, { grain: 0.1 });
  if (!bare) {
    const { angle, place } = signAt(t, q);
    sign(ctx, see, angle, place);
  }
  you(ctx, t, q);
  const glass = handWithTorch(ctx, t, spot, 'glass');
  beam(ctx, glass, spot, on);
  handWithTorch(ctx, t, spot);
  halo(ctx, ...glass, 44, '#fff3d0', on, { grain: 0 });
  form(ctx, (c) => c.rect(-60, 860, W + 120, 280), null, sh(0, H + 60, 0, 880, '#120a38', 0.75));
}

/** 2.42 → 2.43: everything round the cradle goes dark, only the ring and its sign stay. Then the light of a store goes on, and the ring is the rim of a bin */
export const cradleIsABin = {
  k: 'fn',
  lead: 0.5,
  dur: 0.72,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const q = storePlan(s);
    const [dark, light] = [smooth(0, 0.4, u), smooth(0.56, 0.97, u)];
    if (light <= 0) before(ctx);
    else storePicture(ctx, t, s, { bare: true });
    form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), rgba('#0d0b38', light > 0 ? 1 - light : dark));
    const faded = (a, draw) => {
      if (a <= 0) return;
      ctx.save();
      ctx.globalAlpha *= a;
      draw();
      ctx.restore();
    };
    const over = smooth(0, 0.16, u); // ring, sign and lamp are painted a second time over the picture that goes dark
    faded(over * (1 - smooth(0.58, 0.92, u)), () => cradle(ctx, standing, t, q.hold, { warm: 1 - 0.7 * dark, away: smooth(0.2, 0.6, u) }));
    const { angle, place } = signAt(t, q);
    faded(over, () => sign(ctx, light > 0 ? storeLens(t, q) : standing, angle, place));
    faded(over * (1 - dark), () => workLamp(ctx, standing, t));
  },
};
