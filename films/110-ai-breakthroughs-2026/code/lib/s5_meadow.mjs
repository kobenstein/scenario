// S.06: hide and seek on a meadow in the afternoon. The whale, the coal, the numbers, the stone from the museum: all of it stands about in the open and waits. You still count at the tree.
import {
  art, blob, form, H, halo, limb, lin, mix, mixHex, osc, personS, prng, rgba, s2, scaled, sh, spline, W,
} from '../../../../bausatz/index.mjs';
import { lump, lumpFoot } from './coal.mjs';
import { WHO } from './look.mjs';
import { arm, blade, contact, gloom, heaps, heard, inside, placeNumber } from './s5_parts.mjs';
import { stone, stoneShadow } from './stone.mjs';
import { whale } from './whale.mjs';

const GREEN = { light: '#dfe58a', warm: '#a9bd55', mid: '#6f9545', dark: '#2f5a3c', deep: '#173a34' };
const SUN = '#fff0b4';
const SHADE = 'rgba(20,52,52,0.62)';

const times = (s) => ({ a: s.r('S.06'), never: heard(s)('never', 'S.06'), e: s.r('S.07') });
const hillAt = (x) => 452 - 96 * Math.exp(-(((x - 1330) / 560) ** 2)) + 12 * Math.sin(x * 0.006);
const sky = () => art('5 meadow sky', W + 160, 620, (c) => {
  form(c, [[0, 0], [W + 160, 0], [W + 160, 620], [0, 620]], '#8fc7cf', sh(300, 520, 1300, -100, '#fff3c4', 0.95), sh(W + 160, 0, 900, 420, '#4f97b4', 0.8));
  for (const [x, y, k] of [[980, 130, 1.2], [1640, 210, 0.9], [640, 230, 0.7]]) {
    form(c, (q) => blob(q, [[x - 190 * k, y + 30 * k], [x - 130 * k, y - 14 * k], [x - 50 * k, y - 26 * k], [x + 20 * k, y - 58 * k], [x + 110 * k, y - 22 * k], [x + 200 * k, y + 26 * k], [x, y + 40 * k]]), '#e9f0dc', sh(x - 200 * k, y - 60 * k, x + 60 * k, y + 20 * k, '#ffffff', 0.8), sh(0, y + 44 * k, 0, y - 10 * k, '#8fb9c4', 0.6));
  }
}, 1);
/** Tufts of grass on the slope, smaller towards the hill. [x, y, size] */
const tufts = (seed, count, low, high) => {
  const random = prng(seed);
  return Array.from({ length: count }, () => { const v = random() ** 0.8; return { x: random() * (W + 200) - 60, y: mix(low, high, v), size: mix(0.35, 1.7, v), bend: random() - 0.35, tone: random() }; }).sort((a, b) => a.y - b.y);
};
const ground = () => art('5 meadow ground', W + 200, H - 300, (c) => {
  c.translate(100, -300);
  const edge = (dy, f = hillAt) => [...Array.from({ length: 70 }, (_, i) => [i * 32 - 110, f(i * 32 - 110) + dy]), [W + 120, H + 60], [-120, H + 60]];
  form(c, edge(-34, (x) => 440 + 16 * Math.sin(x * 0.004 + 2) - 0.02 * x), '#5d9a86', sh(0, 400, 900, 470, '#d7e6a8', 0.7)); // a wood far away
  form(c, edge(0), GREEN.warm, sh(400, 330, 1500, 620, '#eee79a', 0.75), sh(W, H, 900, 420, GREEN.mid, 0.9));
  form(c, edge(0, (x) => 650 + 40 * Math.sin(x * 0.0024 + 1.1)), GREEN.mid, sh(200, 620, 1200, 900, GREEN.light, 0.75), sh(W, H + 40, 700, 640, GREEN.dark, 0.85));
  const list = tufts(5, 900, 400, 1070).filter(({ x, y }) => y > hillAt(x) + 12);
  for (let k = 0; k < 4; k++) heaps(c, list.filter(({ tone }) => Math.floor(tone * 4) === k), rgba([GREEN.light, GREEN.warm, GREEN.dark, '#8fae4c'][k], 0.6), (q, { x, y, size, bend }) => { for (const d of [-1, 0, 1]) blade(q, x + 6 * d * size, y, (24 + 8 * (1 - Math.abs(d))) * size, (9 * d + 14 * bend) * size, 2.2 * size); });
  const flowers = tufts(19, 170, 470, 1040);
  for (const [k, colour] of [[0, '#fff6dc'], [1, '#e9b7cf'], [2, '#bcd3f2']]) heaps(c, flowers.filter(({ tone }) => Math.floor(tone * 3) === k), colour, (q, { x, y, size }) => { q.moveTo(x + 4.6 * size, y); q.arc(x, y, 4.6 * size, 0, 7); });
}, 1);

/** The oak you count at, its bark, and the shadow side of it */
const EDGE = [[520, 1140], [446, 1010], [404, 880], [388, 640], [392, 400], [424, 180], [500, 20], [560, -60]];
const oak = () => art('5 oak', 760, H + 200, (c) => {
  c.translate(100, 80);
  const side = spline(EDGE, 40);
  const trunk = [[-100, -80], ...side.toReversed(), [-100, 1160]];
  form(c, trunk, '#5f4a3e', sh(-40, 300, 260, 340, '#e8b878', 0.6), sh(470, 500, 180, 480, '#241f33', 0.85));
  inside(c, trunk, (q) => {
    for (let i = 0; i < 15; i++) { // furrows in the bark
      const x = -20 + i * 30;
      const wave = (y) => x + 13 * Math.sin(y * 0.011 + i * 1.7) + (y > 860 ? (y - 860) * 0.1 * (i / 6 - 0.8) : 0);
      form(q, limb([-90, 120 + 30 * (i % 3), 400 - 40 * (i % 2), 700, 940, 1150].map((y) => [wave(y), y]), [2, 7 - (i % 3), 4, 8 - (i % 4), 4, 9], 70), '#30262f', sh(wave(400) - 14, 0, wave(400) + 6, 0, '#c99a6a', 0.35));
    }
  });
}, 1);
const leaves = () => art('5 oak leaves', 1300, 340, (c) => {
  const random = prng(71);
  for (let layer = 0; layer < 3; layer++) {
    const list = Array.from({ length: 150 }, () => { const x = random() * 1240; return { x, y: random() * (230 - 0.13 * x - layer * 30), r: mix(20, 46, random()), a: random() * 6.28 }; });
    heaps(c, list, ['#1f4a38', '#3a6b3c', '#7fa04a'][layer], (q, { x, y, r, a }) => { q.moveTo(x + r * Math.cos(a), y + r * Math.sin(a)); q.ellipse(x, y, r, r * 0.42, a, 0, 7); });
  }
}, 1);

/** A long shadow on the grass, from the foot of a thing towards us to the right */
const fallen = (ctx, x, y, wide, long, k = 0.42) => form(ctx, [[x - wide / 2, y], [x + wide / 2, y - 4], [x + wide * 0.42 + long, y + long * k], [x - wide * 0.3 + long, y + long * k + 6]], SHADE, sh(x + long, y + long * k, x + long * 0.35, y, GREEN.mid, 0.6));

/** You at the tree, leaning on it, both hands over your eyes */
function counting(ctx, x, y, h, t) {
  const { look, hair } = WHO.you;
  const breath = 3 * osc(t, 3.2);
  scaled(ctx, x, y, h / 1000, (c) => {
    c.scale(-1, 1); // you face the tree on the left
    c.rotate(0.12);
    arm(c, look, [22, -764], [112, -900 + breath], { far: true, bend: 1, rim: -1, lit: 0.5, turn: -1.9 });
    personS(c, 0, 0, 1000, { look, hair, t, arms: 'none', nod: 0.12, l: 0.9, r: 0.35, shade: 0.75 });
    arm(c, look, [-6, -760], [84, -896 + breath], { bend: 1, rim: -1, lit: 0.75, turn: -1.9 });
  });
}

export function meadowScene(ctx, t, s) {
  const m = times(s);
  const u = s2(lin(m.a - 0.5, m.e + 0.5, t));
  const near = (k) => -26 * k * u; // the camera moves a step to the right
  ctx.drawImage(sky(), -80 + near(0.3), -20);
  halo(ctx, 480 + near(0.3), 300, 620, SUN, 0.75, { grain: 0.3 });
  ctx.drawImage(ground(), -100 + near(1), 300);

  // the whale lies on the hill
  ctx.save();
  ctx.translate(near(1), 0);
  form(ctx, [[960, 470], [1700, 440], [1960, 560], [1840, 600], [1130, 560]], SHADE, sh(1900, 620, 1500, 480, GREEN.warm, 0.7));
  whale(ctx, 1330, 330, 900, { turn: 0.035, flip: false, sun: [-0.7, -0.7], tone: 'dawn', t: t * 0.8, swim: 0.55 });
  heaps(ctx, Array.from({ length: 60 }, (_, i) => ({ x: 930 + i * 14, i })), GREEN.warm, (q, { x, i }) => blade(q, x, hillAt(x) + 66, 34 + 12 * Math.sin(i * 2.7), 9 * osc(t, 2.6, i * 0.3) + 6, 4));
  ctx.restore();

  // numbers, the coal, the stone, each with its shadow
  ctx.save();
  ctx.translate(near(1.6), 0);
  const numbers = [[30, 866, 562, 160],[18, 1690, 590, 170], [12, 1120, 610, 176]];
  for (const [n, x, y, h] of numbers) {
    fallen(ctx, x, y, h * 0.9, h * 1.5);
    contact(ctx, x, y, h * 0.6, '#12302c', 0.6);
    const lean = 0.03 * osc(t, 2.1, n); // it shifts from one foot to the other
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(lean);
    placeNumber(ctx, n, 0, 0, h, 0);
    ctx.restore();
  }
  ctx.restore();
  ctx.save();
  ctx.translate(near(2.4), 0);
  const [cx, cw] = [1490, 300];
  const foot = lumpFoot(cw);
  fallen(ctx, cx, 772, 250, 330);
  contact(ctx, cx, 770, 190, '#12302c', 0.8);
  lump(ctx, cx, 774 - foot, cw, { light: -2.4, power: 0.7, colour: '#ffe7a0', ash: 0.3 });
  stoneShadow(ctx, 1010, 812, 330, { up: 72, sun: [-1, -0.6], long: 260, colour: '#12302c', a: 0.6 });
  stone(ctx, 1010, 812, 330, { up: 72, turn: -0.08 });
  ctx.restore();

  // the tree with you
  ctx.save();
  ctx.translate(near(3.4), 0);
  fallen(ctx, 560, 950, 170, 620, 0.2);
  contact(ctx, 566, 948, 150, '#12302c', 0.85);
  form(ctx, [[330, 960], [560, 940], [1240, 1100], [420, 1120]], SHADE);
  counting(ctx, 560, 956, 600, t);
  ctx.drawImage(oak(), -100, -80);
  ctx.drawImage(leaves(), -90 + 5 * osc(t, 4.2), -70 + 3 * osc(t, 3.1));
  ctx.restore();

  // grass right in front of the lens
  ctx.save();
  ctx.translate(near(6), 0);
  const random = prng(91);
  for (let k = 0; k < 3; k++) {
    const list = Array.from({ length: 46 }, () => ({ x: random() * (W + 260) - 40, long: mix(70, 200, random() ** 1.6), p: random() * 6 }));
    heaps(ctx, list, [GREEN.deep, '#24503a', mixHex(GREEN.dark, GREEN.mid, 0.5)][k], (q, { x, long, p }) => blade(q, x, H + 40, long + 40, 26 * osc(t, 2.7, p) + 20, 9));
  }
  ctx.restore();
  gloom(ctx, 860, 500, { a: 0.85, near: 340, far: 1250, tone: '#2f5873' }); // late afternoon: the light stays with you and the numbers
}
