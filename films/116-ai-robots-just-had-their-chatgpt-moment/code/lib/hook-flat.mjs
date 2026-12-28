// The stranger's flat, cut open along its whole length: an obstacle course for a robot. Step, shoes, umbrellas, a cat, six doors that all look the same, and at the far end one cup under the only lamp.
import { art, circlePts, clamp, even, form, H, halo, limb, orb, P, plate, prng, rgba, sh, spline, type, W } from '../../../../bausatz/index.mjs';
import { capsule, matter, oval, part, plank, put } from './matter.mjs';
import { CHINA, cup, GOLD, steam } from './kitchen.mjs';

/** Places in the flat, in px of the picture at view 1: outside = floor in front of the step, floor = floor inside (front edge), back = where the wall meets it, door = the opening, step, counter, lamp, cup */
export const FLAT = { outside: 862, floor: 812, back: 752, wall: [372, 414], lintel: 300, step: [268, 414], counter: [880, 1862, 600], doors: { x: 872, y: 236, w: 118, h: 204, gap: 6 }, lamp: [1722, 318], cup: [1722, 600] };
const LAMP = [FLAT.lamp[0], FLAT.lamp[1] + 40];
const WOOD = matter('#5a3f7a', '#ffc27a', '#1d1850', '#ffe6b0');
const FRONTS = matter('#4a3a7c', '#ffb978', '#191a4e', '#ffe0b0');
const CUT = matter('#0b1038', '#a5613f', '#070a26', '#ffc27a');
const STONE = matter('#6a68a4', '#ffd9a0', '#232860', '#fff0cf');
const DIM = matter('#2a2560', '#e89a62', '#0e0f38', '#ffd9a0');

/** Everything in the flat that never moves. Reaches 200 px over every edge of the picture */
const still = () => art('strange flat', W + 400, H + 400, (c) => {
  c.translate(200, 200);
  // night and garden outside
  c.drawImage(plate(800, H + 400, (x, y) => clamp(0.15 + 0.75 * (y / 1200) ** 1.6), [[0, '#070b2c'], [0.6, '#121d5c'], [1, '#24358a']], { grain: 0.2 }), -200, -200);
  const random = prng(1111);
  for (let i = 0; i < 26; i++) form(c, circlePts(-190 + 520 * random(), -180 + 520 * random(), 1 + 1.6 * random(), 8), rgba('#dfe6ff', 0.3 + 0.4 * random()));
  form(c, even([[-220, 900, 1], [-220, 610], [-120, 540], [-40, 600], [30, 560], [100, 640], [170, 700], [180, 900, 1]], 80), '#0c1546', orb(140, 640, 200, '#2c3f96', 0.6));
  form(c, plank(-200, FLAT.outside - 20, 640, 500), '#0a1140', sh(480, 900, 0, 880, '#5f4a86', 0.7));
  // the rooms: one wall, warm where the lamp is
  c.drawImage(plate(1700, 640, (x, y) => clamp(1.04 - Math.hypot((x + 414 - LAMP[0]) / 1330, (y + 160 - LAMP[1] - 60) / 820)), [[0, '#0b103c'], [0.3, '#1f1e5e'], [0.56, '#4b3278'], [0.8, '#a05c58'], [1, '#ffb868']], { grain: 0.22 }), 414, 160);
  for (let x = 432; x < 800; x += 46) form(c, plank(x, 160, 18, 592), rgba('#0c1040', 0.3)); // wallpaper in the hall
  for (let x = 846; x < 2000; x += 58) form(c, plank(x, 440, 2.4, 170), rgba('#1a1348', 0.45)); // tiles over the counter
  for (let y = 440; y < 600; y += 40) form(c, plank(846, y, 1200, 2.4), rgba('#1a1348', 0.45));
  part(c, plank(414, 728, 440, 24), FRONTS, LAMP, { s: 0.5 });
  // floor: boards that run along the flat
  form(c, [[414, FLAT.back], [2120, FLAT.back], [2120, FLAT.floor], [414, FLAT.floor]], '#2a2163', sh(1760, 760, 900, 790, '#d08a54', 0.9), sh(414, 800, 700, 780, '#0e1140', 0.8));
  for (const y of [766, 784]) form(c, plank(414, y, 1706, 1.8), rgba('#0c0f38', 0.5));
  // an archway between hall and kitchen
  part(c, plank(816, 170, 34, 582), WOOD, LAMP, { edge: 0.16 });
  hall(c);
  kitchen(c);
  // what the cut goes through: roof, walls, floor, the cellar below
  part(c, [[330, 96, 1], [2120, 96, 1], [2120, 168, 1], [330, 168, 1]], CUT, [1722, 700], { edge: 0.06, wrap: 0.2 });
  form(c, [[300, -220], [2120, -220], [2120, 96], [300, 96]], '#070a26');
  form(c, [[230, 100], [430, -220], [2120, -220], [2120, 96], [300, 96]], '#0a0f34');
  for (let x = 470; x < 2100; x += 210) form(c, [[x, 96], [x + 26, 96], [x + 26, -220], [x, -220]], '#121a52');
  part(c, plank(FLAT.wall[0], 96, 42, FLAT.lintel - 96), CUT, [1722, 400], { edge: 0.14 });
  part(c, plank(1886, 96, 260, 900), CUT, LAMP, { edge: 0.02, wrap: 0.1 });
  part(c, plank(414, FLAT.floor, 1700, 30), CUT, [1500, 700], { edge: 0.16, wrap: 0.4 });
  form(c, plank(372, FLAT.floor + 30, 1760, 500), '#070a28');
  for (let x = 440; x < 2100; x += 148) form(c, plank(x, FLAT.floor + 30, 30, 34), '#141b54');
  for (let y = 0; y < 5; y++) for (let x = 0; x < 3; x++) part(c, plank(376 - (y % 2) * 26 + x * 54, 872 + y * 30, 50, 26, 2), matter('#1c2464', '#4a4a92', '#0c1140', '#7a6aa8'), [300, 700], { edge: 0.06 });
  // the step
  part(c, plank(FLAT.step[0], FLAT.floor, FLAT.step[1] - FLAT.step[0], FLAT.outside - FLAT.floor + 4, 3), STONE, [900, 560], { edge: 0.12, wrap: 0.5 });
  // the open door leans against the wall inside
  part(c, [[414, 306, 1], [452, 322, 1], [452, 770, 1], [414, 806, 1]], WOOD, LAMP, { edge: 0.2 });
  part(c, oval([444, 566], 5, 9), GOLD, LAMP);
});
/** Coats on hooks, the shoe rack, umbrellas, a small lamp that is off */
function hall(c) {
  part(c, plank(484, 330, 262, 12, 3), WOOD, LAMP);
  const coats = [[518, matter('#4e5c96', '#ffd9a0', '#1f2858', '#fff0cf'), 210], [596, matter('#5a2f5e', '#ffb98a', '#241a48', '#ffe0b8'), 250], [682, matter('#23616f', '#ffd9a0', '#0f2c48', '#fff0cf'), 196]];
  for (const [x, light, tall] of coats) {
    part(c, capsule([x, 342], [x, 358], 4, 4), GOLD, LAMP);
    part(c, even([[x - 12, 350, 1], [x + 12, 350, 1], [x + 34, 384], [x + 38, 350 + tall * 0.7], [x + 42, 350 + tall, 1], [x - 40, 350 + tall - 4, 1], [x - 36, 350 + tall * 0.6], [x - 32, 384]], 70), light, LAMP, { edge: 0.07 });
    form(c, limb(spline([[x + 3, 372], [x - 2, 350 + tall * 0.5], [x + 4, 350 + tall - 6]], 10), [1, 2.4, 2], 20), light.dark);
  }
  part(c, even([[566, 336, 1], [570, 316], [596, 306], [622, 316], [626, 336, 1]], 30), DIM, LAMP);
  form(c, [[470, 800], [646, 800], [560, 812], [414, 812]], null, sh(560, 800, 440, 806, '#080b30', 0.8));
  // the rack: two boards, shoes on both, and one pair in the way
  for (const x of [484, 632]) part(c, plank(x, 694, 10, 110), WOOD, LAMP);
  [[716, [496, 546, 596]], [768, [502, 566]]].forEach(([y, spots], row) => {
    part(c, plank(484, y, 158, 8, 2), WOOD, LAMP, { edge: 0.2 });
    spots.forEach((x, i) => { shoe(c, x + 6, y - 2, 0.86, SHOES[(i + row * 2) % 4]); shoe(c, x, y, 0.86, SHOES[(i + row * 2) % 4]); });
  });
  shoe(c, 430, 806, 1.05, SHOES[1], -0.5);
  shoe(c, 462, 812, 1.05, SHOES[1], 0.05);
  // the umbrella stand, one umbrella leans far out
  for (const [x0, y0, x1, y1, light] of [[716, 780, 744, 604, SHOES[3]], [704, 780, 660, 612, SHOES[2]]]) {
    part(c, limb([[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2], [x1, y1]], [5, 13, 5], 30), light, LAMP, { edge: 0.14 });
    c.save();
    c.strokeStyle = '#c98f4e';
    c.lineWidth = 6;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x1 + (x1 - x0) * 0.1, y1 - 22);
    c.arc(x1 + (x1 - x0) * 0.1 + (x1 > x0 ? 10 : -10), y1 - 24, 10, x1 > x0 ? Math.PI : 0, x1 > x0 ? 2.2 * Math.PI : -1.2 * Math.PI, x1 < x0);
    c.stroke();
    c.restore();
  }
  part(c, even([[682, 706, 1], [742, 706, 1], [736, 806, 1], [688, 806, 1]], 40), matter('#c9743f', '#ffdc9c', '#4f2740', '#fff4d6'), LAMP, { edge: 0.08 });
}
const SHOES = [matter('#2f3b86', '#cdb0d8', '#111848', '#ffe0b0'), matter('#8a4a4c', '#ffc27a', '#35204c', '#ffe6b0'), matter('#7a6fc0', '#ffe3c0', '#2f2a6e', '#fff0cf'), matter('#2f7a80', '#ffd9a0', '#123048', '#fff0cf')];
const shoe = (c, x, y, size, light, angle = 0) => part(c, put(even([[0, 0, 1], [-1, -16], [8, -22], [18, -15], [30, -10], [42, -7], [45, 0, 1]], 40), [x, y], angle, size), light, LAMP, { edge: 0.12 });
/** Six doors that all look the same, the counter below them */
function kitchen(c) {
  const [from, to, top] = FLAT.counter;
  form(c, plank(from, top + 14, to - from, 176), '#1b1a50');
  for (let i = 0; i < 6; i++) {
    const x = from + 8 + i * 162;
    part(c, plank(x, top + 22, 154, 156, 4), FRONTS, LAMP, { edge: 0.02, wrap: 0.36 });
    part(c, plank(x + 52, top + 36, 50, 7, 3), GOLD, LAMP);
  }
  form(c, plank(from, top + 180, to - from, 18), '#0a0e34');
  const { doors } = FLAT;
  form(c, plank(doors.x - 8, doors.y - 8, 6 * (doors.w + doors.gap) + 10, doors.h + 16, 3), '#120f3c');
  for (let i = 0; i < 6; i++) {
    const x = doors.x + i * (doors.w + doors.gap);
    part(c, plank(x, doors.y, doors.w, doors.h, 3), FRONTS, LAMP, { edge: 0.03, wrap: 0.4 });
    part(c, plank(x + 12, doors.y + 12, doors.w - 24, doors.h - 24, 3), { ...FRONTS, ground: '#3f3372' }, LAMP, { edge: 0.01, wrap: 0.3 });
    part(c, oval([x + doors.w - 9, doors.y + doors.h * 0.62], 4.5), GOLD, LAMP);
    type(c, '?', x + doors.w / 2, doors.y + 142, { size: 124, color: '#ffe3b8', align: 'center' });
  }
  part(c, plank(from - 14, top, to - from + 40, 16, 3), matter('#8a5a78', '#ffe0a8', '#2f2560', '#fff6dc'), LAMP, { edge: 0.3 });
  // sugar and a jar stand next to the cup
  for (const [x, w, h, light] of [[1800, 40, 62, CHINA], [1846, 34, 48, GOLD]]) {
    part(c, plank(x - w / 2, top - h, w, h, 6), light, LAMP, { edge: 0.08 });
    part(c, plank(x - w / 2 - 2, top - h - 8, w + 4, 11, 4), WOOD, LAMP);
  }
}
/** The cat sits in the way and looks at whoever comes. h = its height in px, it faces left */
export function cat(ctx, x, y, h, t, { lamp = LAMP, light = matter('#241f58', '#ffb978', '#0b0d34', '#ffe0b0') } = {}) {
  const k = h / 100;
  const at = (points) => points.map(([px, py, corner]) => [x + px * k, y + py * k, corner]);
  const swish = Math.sin(t * 2.1);
  part(ctx, limb(spline(at([[26, -5], [46, -3], [60, -12 - 5 * swish], [62 - 4 * swish, -30 - 8 * swish]]), 20), [6 * k, 6 * k, 5 * k, 3.4 * k], 40), light, lamp, { edge: 0.16 });
  part(ctx, even(at([[-24, 0, 1], [-22, -30], [-20, -54], [-6, -66], [12, -54], [28, -30], [35, -8], [30, 0, 1]]), 80), light, lamp, { edge: 0.06 });
  part(ctx, capsule(...at([[-16, -30], [-20, -4]]), 5 * k, 4.4 * k), light, lamp);
  const nod = 2 * Math.sin(t * 0.7);
  for (const ear of [[[-33, -80], [-31, -101, 1], [-19, -90]], [[-15, -91], [-4, -101, 1], [-3, -80]]]) part(ctx, even(at(ear.map(([px, py, corner]) => [px, py + nod, corner])), 24), light, lamp);
  part(ctx, oval([x - 17 * k, y + (-76 + nod) * k], 17.5 * k, 14.5 * k), light, lamp, { edge: 0.1 });
}
/**
 * The whole flat, wrap it in through() for a camera · t = the cat, the steam and the lamp live · guest(ctx) = who comes in, drawn between the wall and the things that stand in front, cupUp = the cup is lifted by so many px (null = it is gone)
 * haze 0..1 = steam and shadow of the cup, so that they can go before the cup does
 * The guest stands outside at x ≈ 170, y = FLAT.outside; inside his feet are at FLAT.floor − 14.
 */
export function strangeFlat(ctx, { t = 0, guest = null, cupUp = 0, haze = 1, warm = 1 } = {}) {
  ctx.drawImage(still(), -200, -200);
  const [x, y] = FLAT.lamp;
  const glow = warm * (1 + 0.03 * Math.sin(t * 3.1));
  halo(ctx, x, y + 230, 520, '#ffb35c', 0.4 * glow, { grain: 0.5 });
  form(ctx, [[x - 60, y + 20], [x + 60, y + 20], [x + 190, FLAT.counter[2]], [x - 190, FLAT.counter[2]]], null, sh(x, y - 10, x, y + 380, '#ffe0a0', 0.55 * glow, 1.3));
  form(ctx, plank(x - 2, 160, 4, y - 190), '#0a0d30');
  part(ctx, even([[x - 16, y - 40, 1], [x + 16, y - 40, 1], [x + 74, y + 20, 1], [x - 74, y + 20, 1]], 40), matter('#7a4a5c', '#ffcf94', '#2a1a4c', '#ffe9bd'), [x, y + 200]);
  form(ctx, oval([x, y + 20], 74, 9), '#fff3c4');
  halo(ctx, x, y + 26, 130, P.g1, 0.8 * glow, { flat: 0.7, grain: 0.3 });
  if (cupUp !== null) {
    form(ctx, oval([x - 8, y + 283], 42, 5), rgba('#3a1f4c', 0.6 * haze));
    steam(ctx, x, y + 238 - cupUp, 84, t, { strength: 0.9 * haze * (1 - clamp(cupUp / 40)), colour: '#fff0cf' });
    cup(ctx, FLAT.cup[0], FLAT.cup[1] + 1 - cupUp, 50, { lamp: [x, y + 60] });
  }
  guest?.(ctx);
  form(ctx, [[760, 803], [830, 803], [740, 811], [640, 811]], null, sh(790, 804, 650, 808, '#080b30', 0.8));
  cat(ctx, 780, 806, 116, t);
}
