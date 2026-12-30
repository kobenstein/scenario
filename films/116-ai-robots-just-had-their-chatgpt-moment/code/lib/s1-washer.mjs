// 1.18, the dishwasher cut open: cups above, the spray arm still turning, and below them a rack that rolls out over the door and does not end. On the floor in front of it lies the whole long table.
import { at, bk, clamp, even, form, halo, H, limb, lin, mix, P, personF, rgba, s2, scaled, sh, spline, stage, W } from '../../../../bausatz/index.mjs';
import { capsule, CAST, cloth, dish, GOLD, label, LINEN, matter, oval, part, PITCH, places, plank, steam, tableOn } from './signs.mjs';
import { DUSK, ground, lay, shade, spots } from './s1.mjs';

export const BOX = { x: 70, y: 206, w: 560, h: 500 }; // the machine from its side
const FLOOR = 716;
const DOOR = 452;
const HINGE = [BOX.x + BOX.w - 6, FLOOR - 40];
const BASE = HINGE[1] - 34; // where the lower rack runs
const RACK_STEP = 62;
const LONG = 51 * PITCH;
const TINY = stage({ x: 0, h: 2.4, d: 36, yh: 770, f: 1300 });
const tinyTable = () => tableOn(TINY, { at: [(96 - 960) / TINY.k(0), 0], length: LONG, width: 0.96, lamp: [0, 9, -12] });
const WIRE = matter('#8f96c8', '#fff3d6', '#3a4080', '#ffffff');
const CHINA = matter('#e6d3d0', '#fff8e8', '#7a639c', '#ffffff');
const SHELL_SIDE = matter('#6a62a2', '#f6d6c0', '#1f1a50', '#fff6e0');
const kitchenNight = () => ground('behind the dishwasher', spots(0.06, [780, 420, 1050, 520, 0.55, 1.4]), [[0, '#0b0928'], [0.4, '#241a52'], [0.75, '#5a3f78'], [1, '#c07a80']], { grain: 0.3 });
const rackReach = (t, s) => 1900 * lin(s.w('dishwasher') + 0.28, s.b + 0.25, t) ** 1.35;

export function longerThanThat(ctx, t, s) {
  const swing = bk(lin(s.a + 0.02, s.w('dishwasher') + 0.32, t));
  const open = clamp(swing);
  const reach = rackReach(t, s);
  const wash = 1 - s2(lin(s.a - 0.02, s.a + 0.4, t)); // the water is on until the door opens
  lay(ctx, kitchenNight());
  tiles(ctx, open);
  const [hx, hy] = HINGE;
  halo(ctx, hx + 60, 430, 900, '#ffd9a0', 0.62 * open, { grain: 0 });
  form(ctx, [[hx, BOX.y + 30], [hx + 1200, 90], [hx + 1300, FLOOR], [hx, FLOOR - 30]], null, sh(hx, 400, hx + 900, 420, '#ffe2b4', 0.42 * open));
  for (const [dx, high] of [[70, 380], [230, 300], [430, 240]]) steam(ctx, hx + dx, BOX.y + 200, high, t + dx, { strength: 0.7 * open, colour: '#ffe9d6', spread: 0.3 });
  counter(ctx);
  inside(ctx, t, wash, open);
  // the door goes down to the floor
  shade(ctx, oval([hx + DOOR / 2, FLOOR + 16], DOOR * 0.6 * open + 10, 24), [hx + 200, FLOOR - 6], [hx + 200, FLOOR + 40], '#05041c', 0.8 * open);
  scaled(ctx, hx, hy, 1, (c) => {
    part(c, plank(0, -2, DOOR, 34, 8), matter('#7f78b4', '#fff0d2', '#2a2460', '#ffffff'), [100, -500], { edge: 0.14 });
    part(c, plank(DOOR - 96, 32, 60, 14, 5), GOLD, [100, -500]);
  }, -Math.PI / 2 + (Math.PI / 2) * swing);
  lowerRack(ctx, t, reach);
  drops(ctx, t, s, reach);
  casing(ctx);
  // the long table, seen from here, and you beside it
  const T = tinyTable();
  cloth(ctx, T, { light: LINEN.dusk, legs: '#0a0826' });
  places(T, 51, (i, u) => dish(ctx, T, u, -0.08, { shadow: false }));
  const [ex, ey] = T.spot(LONG, 0);
  personF(ctx, ex - 92, ey + 44, 74, { ...CAST.you, t, back: 1, arms: 'pocket', turn: 0.2, l: 0.2, r: 1 });
  const passed = at(t, s.w('longer') - 0.06, 0.2, s2);
  const top = mix(ey, 300, passed);
  form(ctx, plank(ex + 4, top, 5, ey + 34 - top), P.g1);
  label(ctx, '≈ 7 MIN', ex + 34, ey + 32, { size: 92, color: '#ffe9c4', a: at(t, s.a - 0.1, 0.3, s2) });
}
/** Tiles that run towards us, the light of the machine lies on them */
function tiles(ctx, open) {
  form(ctx, plank(-120, FLOOR, W + 240, 500), '#120e38', sh(800, FLOOR, 900, 1040, '#8a5674', 0.62));
  form(ctx, [[HINGE[0] - 20, FLOOR], [HINGE[0] + 900, FLOOR], [HINGE[0] + 1500, H + 60], [HINGE[0] - 420, H + 60]], null, sh(HINGE[0] + 200, FLOOR - 40, HINGE[0] + 420, 1060, '#ffc98e', 0.5 * open));
  for (let i = -14; i <= 14; i++) form(ctx, [[960 + i * 92, FLOOR], [960 + i * 92 + 3, FLOOR], [960 + i * 226 + 7, H + 60], [960 + i * 226, H + 60]], rgba('#0b0830', 0.4));
  for (const y of [742, 786, 858, 972]) form(ctx, plank(-120, y, W + 240, 2 + (y - FLOOR) * 0.012), rgba('#0b0830', 0.4));
}
/** The worktop over it with a tap, a bowl and the name of the thing on the wall */
function counter(ctx) {
  const { x, y, w } = BOX;
  const lamp = [1500, -300];
  part(ctx, plank(-120, y + 8, 200, FLOOR - y - 20, 4), DUSK.dark, lamp, { edge: 0.02 });
  part(ctx, plank(-100, y + 40, 152, FLOOR - y - 90, 6), DUSK.wall, lamp, { edge: 0.03, deep: 160 });
  part(ctx, capsule([18, y + 80], [18, y + 150], 6), GOLD, lamp);
  part(ctx, limb(spline([[150, y - 16], [150, y - 100], [178, y - 142], [222, y - 132], [232, y - 92]], 18), [13, 11, 10, 9, 9], 50), WIRE, lamp, { edge: 0.16 });
  part(ctx, plank(134, y - 34, 32, 22, 5), WIRE, lamp, { edge: 0.12 });
  part(ctx, capsule([166, y - 52], [198, y - 62], 6, 4), WIRE, lamp, { edge: 0.2 });
  part(ctx, plank(-120, y - 18, w + x + 136, 32, 6), DUSK.wood, lamp, { edge: 0.12 });
  label(ctx, 'YOUR DISHWASHER', 290, y - 58, { size: 104, color: '#fff0d8' });
}
/** What is behind its side wall: cups in the upper rack, the spray arm and the water */
function inside(ctx, t, wash, open) {
  const { x, y, w, h } = BOX;
  const [left, right, top, low] = [x + 26, x + w, y + 30, y + h - 40];
  const middle = (left + right) / 2;
  form(ctx, plank(left, top, right - left, low - top), '#5d5796', sh(right, 400, left + 60, 380, '#ffe6be', mix(0.55, 0.95, open)), sh(middle, low, middle, low - 190, '#2c2766', 0.5));
  for (const ry of [top + 150, BASE + 14]) form(ctx, plank(left, ry, right - left, 5), rgba('#2c2766', 0.7)); // the rails
  const lamp = [right + 300, 100];
  const shelf = top + 140;
  for (let i = 0; i < 6; i++) {
    const cx = left + 52 + i * 82;
    const tall = i % 2 ? 82 : 100;
    const glassy = i % 2 === 0;
    const hang = [[cx - 26, shelf, 1], [cx - 21, shelf - tall + 8], [cx - 14, shelf - tall, 1], [cx + 14, shelf - tall, 1], [cx + 21, shelf - tall + 8], [cx + 26, shelf, 1]];
    if (glassy) { form(ctx, even(hang, 50, 0.2), rgba('#e6ecff', 0.4)); form(ctx, plank(cx + 10, shelf - tall + 14, 6, tall - 26, 3), rgba('#ffffff', 0.75)); } else {
      part(ctx, limb(spline([[cx + 20, shelf - 22], [cx + 42, shelf - 26], [cx + 42, shelf - 54], [cx + 18, shelf - 58]], 12), [5, 5, 5], 24), CHINA, lamp);
      part(ctx, even(hang, 50, 0.2), i === 3 ? GOLD : CHINA, lamp, { edge: 0.08, dark: 0.45 });
    }
  }
  for (const wy of [shelf + 2, shelf - 34]) part(ctx, plank(left + 8, wy, right - left - 22, 6, 3), WIRE, lamp, { edge: 0.3 });
  for (let i = 0; i <= 12; i++) form(ctx, plank(left + 10 + i * ((right - left - 30) / 12), shelf - 34, 4, 38), '#8f96c8');
  // the arm turns round its middle, from the side it grows long and short
  const spin = 5.5 * t - 2.2 * (1 - wash) * Math.min(1.2, t);
  for (const [ay, far] of [[shelf + 26, 200], [low - 12, 190]]) {
    const half = far * mix(0.24, 1, Math.abs(Math.cos(spin + ay)));
    if (wash > 0.02) {
      for (let i = -4; i <= 4; i++) {
        const nx = middle + (i / 4) * half * 0.94;
        const fan = i * 9 + 10 * Math.sin(spin * 1.7 + i);
        const high = (120 + 40 * Math.sin(t * 21 + i * 2)) * wash;
        form(ctx, limb(spline([[nx, ay], [nx + fan * 0.5, ay - high * 0.6], [nx + fan, ay - high]], 10), [2.5, 4, 1], 20), rgba('#f2f6ff', 0.62 * wash));
      }
    }
    part(ctx, capsule([middle, ay - 4], [middle, ay + 16], 13), WIRE, lamp, { edge: 0.12 });
    part(ctx, capsule([middle - half, ay], [middle + half, ay], 8), WIRE, lamp, { edge: 0.24 });
  }
  if (wash > 0.02) for (let i = 0; i < 26; i++) { // drops everywhere
    const fall = (t * (1.6 + (i % 5) * 0.3) + i * 0.618) % 1;
    form(ctx, oval([left + 16 + ((i * 0.754877) % 1) * (right - left - 34), top + 12 + fall * (low - top - 24)], 3, 7, 0, 14), rgba('#f2f6ff', 0.6 * wash));
  }
}
/** Plate after plate after plate: the lower rack stands in the machine and comes out without an end */
function lowerRack(ctx, t, reach) {
  const [hx] = HINGE;
  const end = hx - 16 + reach;
  const back = BOX.x + 40;
  const lamp = [hx, 200];
  for (let x = end - 40; x > hx + DOOR - 20; x -= RACK_STEP * 5) {
    part(ctx, capsule([x, BASE], [x, FLOOR - 16], 4), WIRE, lamp);
    part(ctx, oval([x, FLOOR - 13], 15, undefined, 0, 26), DUSK.dark, lamp, { edge: 0.2 });
  }
  for (let i = 0; end - 60 - i * RACK_STEP > back + 34; i++) {
    const x = end - 60 - i * RACK_STEP;
    if (x > W + 120) continue;
    const rattle = 0.02 * Math.sin(t * 34 + i * 1.7) * (reach > 6 ? 1 : 0);
    const small = lin(back + 34, back + 96, x); // new ones come up out of the machine's depth
    scaled(ctx, x, BASE - 104 * small, Math.max(0.05, small), (c) => {
      c.scale(0.42, 1);
      const near = [(lamp[0] - x) / 0.42, lamp[1] - BASE];
      part(c, oval([12, 0], 106, undefined, 0, 60), { ...CHINA, ground: CHINA.dark }, near);
      part(c, oval([0, 0], 106, undefined, 0, 60), CHINA, near, { edge: 0.05, wrap: 0.4, dark: 0.4 });
      part(c, oval([0, 0], 70, undefined, 0, 50), CHINA, [-near[0], -near[1]], { edge: 0.05, dark: 0.4 });
    }, rattle);
    part(ctx, capsule([x + 24, BASE], [x + 32, BASE - 92 * small], 3), WIRE, lamp);
  }
  for (const y of [BASE, BASE - 62]) part(ctx, plank(back, y - 4, end - back, 8, 3), WIRE, lamp, { edge: 0.3 });
  part(ctx, capsule([end, BASE], [end, BASE - 76], 5), WIRE, lamp);
}
/** Its plates are still wet: drops fall from the rack and burst on the floor */
function drops(ctx, t, s, reach) {
  for (let i = 0; i < 16; i++) {
    const own = (t - s.a) * 1.5 + i * 0.618;
    const [round, share] = [Math.floor(own), own % 1];
    const along = ((i * 0.754877 + round * 0.569840) % 1) * 1500 + 30;
    if (along > reach - 40) continue;
    const x = HINGE[0] + along;
    const ground0 = along < DOOR ? HINGE[1] - 4 : FLOOR + 14;
    const fall = lin(0, 0.6, share) ** 2;
    if (share < 0.6) form(ctx, oval([x, mix(BASE + 8, ground0, fall)], 3.4, 6 + 5 * fall, 0, 16), '#f2f6ff');
    else form(ctx, (c) => { const r = 5 + 26 * lin(0.6, 1, share); c.ellipse(x, ground0, r, r * 0.26, 0, 0, 2 * Math.PI); c.ellipse(x, ground0, r * 0.82, r * 0.2, 0, 0, 2 * Math.PI, true); }, rgba('#f2f6ff', 0.7 * (1 - lin(0.6, 1, share))));
  }
}
/** What is left of its case after the cut: back wall, ceiling, sump and feet */
function casing(ctx) {
  const { x, y, w, h } = BOX;
  const lamp = [2000, -300];
  shade(ctx, oval([x + w / 2, FLOOR + 14], w * 0.62, 30), [x + 300, FLOOR - 8], [x + 300, FLOOR + 48], '#05041c', 0.85);
  part(ctx, plank(x, y + h - 42, w, 52, 6), SHELL_SIDE, lamp, { edge: 0.06 });
  part(ctx, plank(x, y + 12, 28, h - 10, 6), SHELL_SIDE, lamp, { edge: 0.14 });
  part(ctx, plank(x, y + 12, w, 20, 5), SHELL_SIDE, lamp, { edge: 0.2 });
  for (const fx of [x + 40, x + w - 92]) part(ctx, plank(fx, FLOOR - 8, 52, 20, 4), DUSK.dark, [2000, 0]);
}
