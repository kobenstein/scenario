// 1.28 · Night in a workshop. The question mark sinks onto a potter's wheel and is clay. The wheel is a machine, and it pulls up its own successor:
// larger, brighter, and without a hand. The watchman sleeps, and so does the cat on the potter's stool.
import {
  art, blob, circlePts, clamp, dress, form, H, halo, limb, lin, mix, orb, P, prng, rgba, s2, scaled, sh, type, W, withUnit, xo,
} from '../../../../bausatz/index.mjs';
import { handShape, headF } from '../../../../bausatz/person-parts.mjs';
import { turbine } from './machine.mjs';
import { smooth, timesOf, through, zoomBetween } from './passage.mjs';
import { natures, smoke, written } from './s1_smoke.mjs';
import { MARK, eveningWithoutSmoke, nameplate, smokePlan } from './s1_skywriting.mjs';
import { benchAt, benchBehind, benchFront, caliperPlan, discBecomesRing, ringIsLit } from './s1_caliper.mjs';
import { step, turned } from './s1_teile.mjs';

const TURN = 2 * Math.PI;
export const potterPlan = (s) => {
  const w = (phrase, nth = 0) => s.T.G(phrase, nth, s.r('1.28') - 0.1);
  return { he: s.r('1.28'), machine: w('machine'), build: w('build'), own: w('own'), successor: w('successor'), better: w('better'), one: w('one'), nobody: w('nobody'), awake: w('awake'), at: s.r('1.29') };
};

// ── the room, in px of the picture at rest ──
const PANE = { x: 176, y: 112, w: 576, h: 324 }; // the window: as wide as the picture, so that we can come out of it
export const WHEEL = { x: 860, y: 768, r: 190, flat: 0.3 };
const FULL = { x: W / 2, y: H / 2, r: H / 2 };
const PANE_SEEN = { x: PANE.x + PANE.w / 2, y: PANE.y + PANE.h / 2, r: PANE.h / 2 };
/** What the camera sees: a circle of the room that fills the height of the picture */
function look(t, p) {
  const near = smooth(p.machine, p.better + 0.2, t);
  const side = smooth(p.nobody - 0.5, p.nobody + 0.75, t);
  const base = zoomBetween(FULL, { x: 892, y: 547, r: 531 }, near); // no closer: the disc has to stay under the upper edge and the words above the subtitles
  const on = zoomBetween(base, { x: 1052, y: 547, r: 531 }, side);
  return { ...on, r: on.r * (1 - 0.006 * Math.max(0, t - p.nobody)) };
}

const WOOD = ['#5a3558', '#c98a86', '#2b1746'];
function room(c, lit) {
  // the wall: violet, colder where the window is
  form(c, (q) => q.rect(-420, -420, W + 840, H + 840), '#211655', sh(1650, 0, 700, 300, '#130c3c', 0.85), sh(0, 1040, 0, 560, '#120b38', 0.75), orb(470, 330, 900, '#4c2c84', 0.55, 1.4));
  if (lit > 0) { halo(c, WHEEL.x, 380, 1120, '#1c7fc4', 0.62 * lit, { grain: 0.6 }); halo(c, WHEEL.x, 380, 640, '#37bde0', 0.4 * lit, { grain: 0.6 }); }
  // the floor: boards that run towards the wall
  form(c, (q) => q.rect(-420, 930, W + 840, 600), '#241447', sh(0, 1200, 0, 930, '#120a30', 0.9));
  for (let i = -9; i <= 9; i++) form(c, limb([[960 + i * 150, 930], [960 + i * 262, 1240]], [1, 2.4]), rgba('#0d0728', 0.7));
  if (lit > 0) halo(c, WHEEL.x, 1000, 900, '#37bde0', 0.35 * lit, { flat: 0.16, grain: 0.6 });
}
function pane(c, inside) {
  const { x, y, w, h } = PANE;
  form(c, (q) => { q.rect(x - 24, y - 24, w + 48, h + 48); }, '#3a2158', sh(0, y + h + 40, 0, y + h * 0.5, '#170c36', 0.8), sh(0, y - 40, 0, y + 20, '#7c4a7c', 0.6));
  c.save();
  c.beginPath();
  c.rect(x, y, w, h);
  c.clip();
  inside(c);
  c.restore();
  form(c, [[x - 46, y + h + 24], [x + w + 46, y + h + 24], [x + w + 58, y + h + 46], [x - 58, y + h + 46]], '#6a4270', sh(0, y + h + 60, 0, y + h + 30, '#2a1548', 0.8), sh(0, y + h + 10, 0, y + h + 34, '#f0a68c', 0.6));
}

// ── pots on the shelves: profiles [radius, height] from the foot to the lip ──
const POTS = [
  [[44, 0], [64, 40], [70, 88], [48, 128], [30, 146], [36, 162]], [[36, 0], [86, 34], [98, 62], [96, 70]], [[28, 0], [40, 60], [34, 120], [20, 168], [24, 186]], [[52, 0], [60, 30], [60, 96], [54, 104]],
  [[30, 0], [58, 30], [64, 60], [40, 92], [26, 104], [30, 112]], [[40, 0], [48, 70], [66, 118], [70, 126]],
];
const around = (profile, flat = 0.2) => (q) => { // the outline of something thrown on a wheel
  const count = 26;
  for (let i = 0; i <= count; i++) {
    const at = (i / count) * (profile.length - 1);
    const k = Math.min(profile.length - 2, Math.floor(at));
    const u = s2(at - k) * 0.5 + (at - k) * 0.5;
    const [r, up] = [mix(profile[k][0], profile[k + 1][0], u), mix(profile[k][1], profile[k + 1][1], u)];
    q.moveTo(r, -up);
    q.ellipse(0, -up, Math.max(0.5, r), Math.max(0.3, r * flat), 0, 0, TURN);
  }
};
const potPicture = (kind, lit) => art(`pot ${kind} ${lit}`, 220, 230, (c) => {
  c.translate(110, 206);
  const profile = POTS[kind];
  const [rim, up] = profile.at(-1);
  form(c, around(profile, 0.12), lit ? '#2c4a86' : '#33205f', sh(100, 0, 0, 0, '#150c3c', 0.9), sh(-100, 0, lit ? -10 : -44, 0, lit ? '#8fe6ff' : '#9a5a92', lit ? 1 : 0.75));
  form(c, (q) => q.ellipse(0, -up, rim - 4, rim * 0.12, 0, 0, TURN), lit ? '#123a5e' : '#170d3e');
}, 1.6);
const SHELF = [[1190, 262, [2, 0, 4, 1, 3, 5, 0]], [1190, 470, [1, 3, 5, 2, 4, 0, 1]], [-60, 640, [4, 3]]];
function shelves(c, lit) {
  for (const [x, y, kinds] of SHELF) {
    const wide = kinds.length * 126 + 40;
    kinds.forEach((kind, i) => {
      for (const on of [0, 1]) {
        if (on && lit <= 0) continue;
        c.save();
        c.globalAlpha *= on ? lit * mix(1, 0.4, Math.min(1, Math.abs(x + i * 126 - WHEEL.x) / 1100)) : 1;
        c.drawImage(potPicture(kind, on), x - 40 + i * 126, y - 206, 220, 230);
        c.restore();
      }
    });
    form(c, (q) => q.rect(x - 10, y, wide, 17), WOOD[0], sh(0, y + 26, 0, y + 6, WOOD[2], 0.9), sh(x - 20, 0, x + 500, 0, '#4fb8d8', 0.6 * lit), sh(0, y - 4, 0, y + 5, WOOD[1], 0.6));
    form(c, (q) => q.rect(x - 10, y + 17, wide, 26), rgba('#0b0628', 0.45));
  }
}

// ── the wheel ──
function table(c, lit, warm, told = 1) {
  const { x } = WHEEL;
  // flywheel and shaft in the dark below
  form(c, (q) => q.ellipse(x, 1052, 250, 50, 0, 0, TURN), '#2a1846', sh(0, 1110, 0, 1030, '#0f0830', 0.9), sh(x - 260, 0, x - 60, 0, '#7a4a80', 0.5));
  form(c, limb([[x, 900], [x, 1050]], [17, 17]), '#3c2450', sh(x + 20, 0, x - 4, 0, '#140a34', 0.8));
  for (const side of [-1, 1]) form(c, [[x + side * 344, 890], [x + side * 392, 890], [x + side * 412, 1140], [x + side * 362, 1140]], '#4a2b56', sh(x + side * 420, 0, x + side * 350, 0, side > 0 ? '#e8a26c' : '#170b38', side > 0 ? 0.55 * warm : 0.85), sh(0, 1140, 0, 900, '#160b38', 0.7));
  // the board with the wheel on it
  form(c, [[x - 372, 796], [x + 372, 796], [x + 424, 842], [x - 424, 842]], '#7a4a68', sh(0, 846, 0, 790, '#40244f', 0.7), sh(x, 0, x + 430, 0, '#40244f', 0.4), orb(x, 812, 420, '#6fd8ee', 0.75 * lit));
  form(c, (q) => q.ellipse(x, 822, 216, 24, 0, 0, TURN), rgba('#160a36', 0.7));
  form(c, (q) => q.rect(x - 424, 842, 848, 60), '#5c3560', sh(0, 920, 0, 848, '#2a1548', 0.85), sh(x + 440, 0, x + 180, 0, '#f0a878', 0.55 * warm));
  if (told > 0) type(c, "JACK CLARK'S PREDICTION", x, 880, { size: 35, font: 'sans', weight: 700, sp: 6.6, align: 'center', color: '#ffe9cf', a: told });
}

// ── the clay: a body of revolution. A profile is 25 points [radius, height] from the wheel to the lip ──
const N = 24;
const LUMP = Array.from({ length: N + 1 }, (_, i) => { const v = i / N; return [150 * Math.sqrt(Math.max(0, 1 - v ** 3.2)), 152 * Math.sin((v * Math.PI) / 2) ** 0.9]; });
const TOWER = Array.from({ length: N + 1 }, (_, i) => { const v = i / N; const r = mix(122, 50, v ** 0.6) + 9 * Math.sin(v * 9); return [v > 0.88 ? r * Math.sqrt(Math.max(0, 1 - ((v - 0.88) / 0.12) ** 2.4)) : r, 372 * v ** 0.94]; });
const BOWL = Array.from({ length: N + 1 }, (_, i) => { const v = i / N; return [v < 0.45 ? mix(112, 47, s2(v / 0.45)) : mix(47, 214, ((v - 0.45) / 0.55) ** 1.25), 330 * v ** 0.86]; });
const PLATE = Array.from({ length: N + 1 }, (_, i) => { const v = i / N; if (v < 0.5) return [mix(106, 34, s2(v / 0.5)), 262 * (v / 0.5)]; if (v < 0.92) { const u = (v - 0.5) / 0.42; return [mix(34, 402, u ** 0.8), 262 + 44 * u ** 1.8]; } return [402 - 4 * ((v - 0.92) / 0.08), 306 + 22 * ((v - 0.92) / 0.08)]; });
const blend = (one, other, u) => one.map(([r, up], i) => [mix(r, other[i][0], u), mix(up, other[i][1], u)]);
/** The shape at time t. lump 0 … 1 = how much of the clay has arrived */
function shape(t, p, lump) {
  const tower = smooth(p.build - 0.12, p.build + 0.5, t);
  const bowl = smooth(p.own - 0.1, p.own + 0.52, t);
  const plate = smooth(p.successor + 0.05, p.better - 0.12, t);
  let now = blend(LUMP, TOWER, tower);
  now = blend(now, BOWL, bowl);
  now = blend(now, PLATE, plate);
  const falls = smooth(p.better + 0.05, p.better + 0.7, t); // what stays on the wheel sinks back
  now = blend(now, LUMP.map(([r, up]) => [0.66 * r, 0.34 * up]), falls);
  return { profile: now.map(([r, up]) => [r * lump ** 0.4, up * lump]), tower, bowl, plate, falls };
}
const CLAY = ['#c9a59c', '#ffe6cd', '#6c4470'];
function clayBody(c, t, turn, { profile, plate, falls }, lit, warm) {
  const { flat } = WHEEL;
  const [rim, top] = profile.at(-1);
  const widest = Math.max(...profile.map(([r]) => r));
  const high = Math.max(20, top);
  const lines = (q) => { for (let i = 0; i <= 72; i++) { const at = (i / 72) * N; const k = Math.min(N - 1, Math.floor(at)); const [r, up] = [mix(profile[k][0], profile[k + 1][0], at - k), mix(profile[k][1], profile[k + 1][1], at - k)]; q.moveTo(r, -up); q.ellipse(0, -up, Math.max(0.5, r), Math.max(0.4, r * flat), 0, 0, TURN); } };
  form(c, lines, CLAY[0], sh(widest * 0.95, 0, widest * 0.02, 0, CLAY[2], 0.85), sh(-widest, 0, -widest * 0.36, 0, '#ffd9c0', 0.8), sh(0, 30, 0, -0.5 * high, mix(0, 1, lit) > 0.02 ? '#4aa6c4' : CLAY[2], 0.35 + 0.35 * lit), sh(widest * 1.02, 0, widest * 0.72, 0, '#ffb070', 0.7 * warm));
  // grooves run upwards, as if fingers went along the clay
  c.save();
  c.beginPath();
  lines(c);
  c.clip();
  const every = 23;
  const flow = (turn * 5.2) % every;
  for (let up = flow - every; up < top - 6; up += every) {
    if (up < 2) continue;
    const share = up / Math.max(1, top);
    const at = share * N;
    let k = 0;
    while (k < N - 1 && profile[k + 1][1] < up) k++;
    void at;
    const u = clamp((up - profile[k][1]) / (profile[k + 1][1] - profile[k][1] || 1));
    const r = mix(profile[k][0], profile[k + 1][0], u);
    const arc = (dy) => Array.from({ length: 21 }, (_, i) => { const a = Math.PI * (0.02 + 0.96 * (i / 20)); return [r * Math.cos(a), -up - dy + r * flat * Math.sin(a) + 0.03 * r * Math.sin(a * 2 + turn)]; });
    form(c, limb(arc(0), Array.from({ length: 21 }, (_, i) => 2.6 * Math.sin((Math.PI * i) / 20)), 40), rgba('#7d5478', 0.55 * (1 - falls)));
    form(c, limb(arc(5), Array.from({ length: 21 }, (_, i) => 1.8 * Math.sin((Math.PI * i) / 20)), 40), rgba('#ffeedd', 0.55 * (1 - falls)));
  }
  c.restore();
  // the opening on top: first a hollow, then the face of a plate
  if (rim > 6) {
    const y = -top;
    form(c, (q) => q.ellipse(0, y, rim * 0.965, rim * flat * 0.95, 0, 0, TURN), step('#6a4270', '#d9b9ab', plate, 12), sh(0, y - rim * flat, 0, y + rim * flat * 0.5, step('#3a2154', '#b28594', plate, 12), 0.7), sh(-rim, 0, -0.2 * rim, 0, '#ffe2cc', 0.55 * plate));
    if (plate > 0.15) {
      const count = 7;
      for (let i = 0; i < count; i++) {
        const own = ((i + (turn * 0.32) % 1) / count);
        const r = own * rim * 0.95;
        const a = Math.sin(Math.PI * own) * plate;
        if (r < 8 || a <= 0) continue;
        const ring = (off) => Array.from({ length: 41 }, (_, k) => { const angle = (k / 40) * TURN; return [(r + off) * Math.cos(angle), y + (r + off) * flat * Math.sin(angle)]; });
        form(c, limb(ring(0), Array.from({ length: 41 }, () => 1.7), 80), rgba('#8a5f80', 0.6 * a));
      }
    }
  }
}

// ── the sleepers ──
const WATCH = dress(['#2f3a86', '#ffc487', '#161b4e'], ['#b97f60', '#ffd3a0', '#5b3a4a'], { hair: '#241a3c' });
const peakedCap = (c) => {
  form(c, (q) => blob(q, [[-60, -52], [-66, -84], [-34, -112], [20, -116], [62, -96], [66, -62], [50, -50]]), '#3a48a6', sh(-70, 0, -10, 0, '#141a4c', 0.8), sh(80, -70, 30, -80, '#ffc487', 0.85));
  form(c, limb([[-58, -52], [0, -42], [58, -50]], [9, 10, 9], 14), '#10143e');
  form(c, circlePts(48, -78, 10, 16), P.g2);
  form(c, (q) => blob(q, [[34, -50, 1], [66, -50], [112, -18], [102, -6], [44, -26]]), '#0d1136', sh(118, 0, 60, -30, '#ffc487', 0.7));
};
/** He sits on his chair and has sunk forward onto the table: head on his folded arms, the cap over his face */
function watchman(c, t, p, lit) {
  const [x, y] = [1694, 1014]; // the floor under his hips
  const TOP = 792; // his table
  const breath = Math.sin(t * 1.55);
  const slips = smooth(p.awake - 0.07, p.awake + 0.26, t); // at AWAKE his cap slides deeper over his face, and he sinks a little
  const sinks = 5 * smooth(p.awake - 0.02, p.awake + 0.4, t);
  const [coat, warm, deep] = WATCH.coat;
  const [skin, , skinDeep] = WATCH.skin;
  const wood = ['#6a4058', '#efb088', '#2c1744'];
  const cold = '#6fdcf2'; // the light of the new disc
  const to = (dx, up) => [x + dx, y - up];
  const line = (points, radii, tone, ...light) => form(c, limb(points.map(([dx, up]) => to(dx, up)), radii, 26), tone, ...light);
  const [lx, ly] = [x - 336, TOP + 2];
  // the chair: its back stands free behind him
  const post = (up) => 86 + 0.2 * Math.max(0, up - 150);
  line([[post(0) - 40, 12], [post(150) - 40, 150], [post(372) - 40, 372]], [8, 8, 7], wood[2]);
  for (const up of [244, 300, 354]) line([[post(up) - 40, up + 4], [post(up), up]], [8, 8], wood[2], sh(x + post(up) - 60, 0, x + post(up) + 10, 0, wood[0], 0.7));
  line([[-34, 12], [-32, 150]], [8, 8], wood[2]);
  // the far legs of the table
  for (const dx of [-350, -112]) line([[dx, 16], [dx, 210]], [9, 10], wood[2]);
  halo(c, lx, ly - 70, 560, '#ffb35c', 0.66 + 0.02 * Math.sin(t * 7), { grain: 0.5 });
  // legs: one bent under the chair, the other stretched out under the table
  const trousers = ['#27306f', '#0f1338'];
  line([[24, 178], [-122, 170], [-196, 40]], [32, 26, 16], trousers[1], sh(x - 240, 0, x - 150, 0, warm, 0.35));
  form(c, (q) => blob(q, [to(-176, 34), to(-184, 8), to(-236, 2), to(-262, 22), to(-252, 34), to(-214, 46), to(-196, 58)]), '#0a0d28', sh(x - 268, y - 40, x - 214, y - 10, warm, 0.6));
  line([[36, 180], [-130, 176], [-96, 34]], [36, 29, 18], trousers[0], sh(0, y - 140, 0, y - 196, trousers[1], 0.7), sh(x - 176, 0, x - 112, 0, warm, 0.55), sh(x + 60, 0, x - 30, 0, trousers[1], 0.8));
  form(c, (q) => blob(q, [to(-74, 32), to(-74, 0, 1), to(-160, 0), to(-170, 14), to(-140, 28), to(-116, 44)]), '#0c102f', sh(x - 176, 0, x - 128, 0, warm, 0.6));
  // the seat and the legs on our side
  form(c, (q) => q.roundRect(x - 52, y - 166, 154, 18, 6), wood[0], sh(0, y - 142, 0, y - 164, wood[2], 0.8), sh(x - 60, 0, x + 10, 0, wood[1], 0.4));
  line([[-44, 0], [-42, 152]], [9, 9], wood[0], sh(x - 30, 0, x - 46, 0, wood[2], 0.8));
  // the table
  form(c, [to(-390, 228), to(-78, 228), to(-64, 210), to(-404, 210)], '#8a5668', sh(0, TOP + 16, 0, TOP - 8, '#4a2a50', 0.7), orb(lx, TOP, 260, '#ffc98a', 0.8));
  form(c, (q) => q.rect(x - 404, TOP + 12, 340, 20), wood[0], sh(0, TOP + 40, 0, TOP + 14, wood[2], 0.9));
  for (const dx of [-384, -84]) line([[dx, -6], [dx, 192]], [10, 11], wood[0], sh(x + dx + 14, 0, x + dx - 4, 0, wood[2], 0.8), sh(x + dx - 14, 0, x + dx - 2, 0, wood[1], dx < -200 ? 0.5 : 0.2));
  form(c, (q) => q.ellipse(x - 190, TOP - 1, 128, 9, 0, 0, TURN), rgba('#1c0d38', 0.6));
  // the far arm lies under his head
  line([[-120, 268], [-168, 240], [-286, 242]], [26, 23, 17], deep, sh(x - 300, 0, x - 200, 0, warm, 0.5));
  handShape(c, WATCH, x - 304, y - 239, Math.PI, 1, 0.62, 0);
  // the body: bent round, it goes up and down with his breath
  const b = 4.5 * breath - sinks;
  const back = [[70, 149, 0], [72, 200, 0.2], [58, 256, 0.6], [18, 306, 1], [-40, 338, 1], [-98, 342, 0.8], [-146, 318, 0.6], [-156, 276, 0.4], [-120, 236, 0.1], [-86, 208, 0], [-76, 172, 0], [-62, 148, 0]];
  const outline = (q) => blob(q, back.map(([dx, up, moves]) => to(dx, up + moves * b)));
  form(c, outline, coat, sh(x + 124, y - 180, x - 30, y - 300, deep, 0.95), sh(0, y - 140, 0, y - 230, deep, 0.6), sh(x - 190, y - 300, x - 70, y - 262, warm, 0.7), sh(x - 120, y - 380, x - 60, y - 306, cold, 0.75 * lit));
  c.save();
  c.beginPath();
  outline(c);
  c.clip();
  line([[-90, 184], [0, 178], [100, 186]], [9, 9, 9], '#0c102f'); // his belt
  line([[-34, 336 + b], [-14, 262], [-12, 196]], [1.4, 2.6, 1.4], rgba('#0f1440', 0.7)); // the seam in the middle of his back
  c.restore();
  // keys on the belt: they swing with his breath
  const [kx, ky] = to(40, 172);
  scaled(c, kx, ky, 1, (q) => {
    form(q, limb(Array.from({ length: 17 }, (_, i) => [13 * Math.sin((i / 16) * TURN), 14 - 13 * Math.cos((i / 16) * TURN)]), Array(17).fill(2.4), 34), P.g2);
    for (const [dx, long] of [[-7, 34], [1, 40], [8, 31]]) { form(q, limb([[dx * 0.6, 25], [dx, 25 + long]], [2.6, 2.6]), P.g2, sh(10, 0, -6, 0, '#7a4a30', 0.7)); form(q, circlePts(dx * 0.7, 30, 5, 14), P.g2); }
  }, 0.09 * Math.sin(t * 1.55 - 0.8));
  // neck, head and cap
  const [hx, hy] = to(-208, 296 + 0.5 * b);
  form(c, limb([to(-120, 314 + 0.8 * b), [hx + 26, hy + 2]], [24, 21], 14), skin, sh(0, y - 280, 0, y - 316, skinDeep, 0.9));
  line([[-104, 340 + 0.8 * b], [-140, 300 + 0.5 * b]], [15, 14], deep, sh(0, y - 370, 0, y - 316, cold, 0.6 * lit));
  scaled(c, hx, hy, 0.66, (q) => {
    q.rotate(-0.98 + 0.012 * breath);
    headF(q, WATCH, 'short', -1, 0, { l: 0.95, r: 0.15 + 0.3 * lit });
    q.translate(mix(3, -13, slips), mix(-4, 24, slips));
    q.rotate(mix(0.46, -0.2, slips));
    q.scale(-1, 1);
    peakedCap(q);
  });
  // the near arm, folded in front of it
  line([[-92, 306 + 0.6 * b], [-122, 254], [-262, 240]], [31, 28, 19], coat, sh(0, y - 222, 0, y - 262, deep, 0.85), sh(x - 292, 0, x - 200, 0, warm, 0.8), sh(x - 60, 0, x - 116, 0, deep, 0.8), sh(x - 110, y - 350, x - 98, y - 296, cold, 0.5 * lit));
  form(c, limb([to(-256, 260), to(-258, 221)], [3, 3]), deep);
  handShape(c, WATCH, x - 283, y - 238, Math.PI, 1, 0.66, 1);
  if (lit > 0) halo(c, x - 90, y - 300, 330, '#59d3ee', 0.2 * lit, { grain: 0.8 });
  // the lantern beside his head
  form(c, (q) => q.ellipse(lx, ly, 40, 6, 0, 0, TURN), rgba('#160b34', 0.6));
  form(c, [[lx - 30, ly - 4], [lx + 30, ly - 4], [lx + 24, ly - 96], [lx - 24, ly - 96]], '#ffd98f', orb(lx, ly - 40, 60, '#fff6dc', 1), sh(0, ly + 6, 0, ly - 50, '#f09a46', 0.6));
  form(c, limb([[lx, ly - 24], [lx + 2 * Math.sin(t * 9), ly - 62 - 4 * Math.sin(t * 13)]], [10, 2]), '#fffdf2');
  form(c, (q) => { q.roundRect(lx - 36, ly - 12, 72, 14, 4); q.roundRect(lx - 32, ly - 108, 64, 14, 4); }, '#33204a', sh(lx - 40, 0, lx, 0, '#a86a5c', 0.6));
  form(c, [[lx - 22, ly - 108], [lx + 22, ly - 108], [lx + 10, ly - 128], [lx - 10, ly - 128]], '#33204a');
  form(c, limb(Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (1 + i / 12); return [lx + 34 * Math.cos(a), ly - 110 + 58 * Math.sin(a)]; }), Array.from({ length: 13 }, () => 2.6), 26), '#54365c');
  // a moth goes round the light
  const moth = [lx + 86 * Math.cos(t * 2.3) + 20 * Math.sin(t * 5.1), ly - 92 + 40 * Math.sin(t * 3.4)];
  for (const side of [-1, 1]) form(c, [[moth[0], moth[1]], [moth[0] + side * 12, moth[1] - 9 * Math.abs(Math.sin(t * 31))], [moth[0] + side * 8, moth[1] + 6]], '#ffe9c4');
}
const STOOL = { x: 262, y: 1010, seat: 214 };
function catOnStool(c, t, p, lit) {
  const { x, y, seat } = STOOL;
  const top = y - seat;
  for (const [dx, shade] of [[-62, 1], [66, 1], [-84, 0], [88, 0]]) form(c, limb([[x + dx * 0.72, top + 14], [x + dx, y + (shade ? -14 : 0)]], [8, 9]), shade ? '#2c1744' : '#5c3558', ...(shade ? [] : [sh(x + dx + 14, 0, x + dx - 6, 0, '#58c8e4', 0.6 * lit)]));
  form(c, limb([[x - 70, y - 70], [x + 74, y - 70]], [6, 6]), '#3c2250');
  form(c, (q) => { q.ellipse(x, top + 12, 104, 21, 0, 0, TURN); q.rect(x - 104, top - 2, 208, 14); q.moveTo(x + 104, top - 2); q.ellipse(x, top - 2, 104, 21, 0, 0, TURN); }, '#6a4058', sh(0, top + 34, 0, top, '#2c1744', 0.8), sh(x + 110, 0, x + 20, 0, '#58c8e4', 0.6 * lit));
  // the cat: curled up, its head on its paws, the tail hangs down
  const breath = Math.sin(t * 2.1);
  const fur = ['#e7d6e8', '#ffffff', '#7f6aa6'];
  const light = [sh(0, top + 10, 0, top - 60, fur[2], 0.75), sh(x + 110, 0, x + 26, 0, mix(0, 1, lit) > 0.02 ? '#8fe6ff' : fur[1], 0.35 + 0.6 * lit)];
  const swing = 6 * Math.sin(t * 1.3);
  form(c, limb([[x - 70, top - 16], [x - 96, top + 6], [x - 92 + 0.4 * swing, top + 62], [x - 82 + swing, top + 98], [x - 64 + 1.3 * swing, top + 104]], [15, 13, 10, 8, 5], 40), fur[0], ...light);
  form(c, (q) => blob(q, [[x - 88, top - 4], [x - 82, top - 46 - 2 * breath], [x - 34, top - 82 - 3 * breath], [x + 26, top - 74 - 2 * breath], [x + 62, top - 40], [x + 60, top], [x - 20, top + 9]]), fur[0], ...light);
  form(c, (q) => blob(q, [[x - 60, top - 66], [x - 20, top - 82 - 3 * breath], [x + 6, top - 66], [x - 26, top - 52]]), '#8a76b4');
  const twitch = Math.max(0, Math.sin(lin(p.awake, p.awake + 0.34, t) * TURN * 1.5)) * 8 * (t < p.awake + 0.34 ? 1 : 0);
  form(c, [[x + 38, top - 56], [x + 40 - twitch * 0.4, top - 84 + twitch * 0.3], [x + 60, top - 64]], fur[0], ...light);
  form(c, [[x + 72, top - 62], [x + 90 + twitch, top - 84 + twitch], [x + 96, top - 54]], fur[0], ...light);
  form(c, (q) => blob(q, [[x + 34, top - 30], [x + 42, top - 58], [x + 70, top - 66], [x + 100, top - 50], [x + 108, top - 26], [x + 88, top - 8], [x + 52, top - 8]]), fur[0], ...light);
  form(c, limb([[x + 54, top - 2], [x + 96, top - 2], [x + 112, top - 4]], [9, 10, 7], 14), fur[0], ...light);
  for (const [ex, wide] of [[62, 9], [88, 8]]) form(c, limb([[x + ex - wide, top - 36], [x + ex, top - 32], [x + ex + wide, top - 36]], [1.1, 1.8, 1.1], 10), '#3a2154'); // closed eyes
  form(c, circlePts(x + 78, top - 24, 3.4, 10), '#b96a86');
}

/** The successor. rise 0 = it lies on the clay as a plate … 1 = it hangs in the room and turns to us */
export const NEXT = { x: 860, y: 372, r: 398, flat: 0.72 };
/** The bright turbine, middle (x, y), radius r, flat = how far it is tilted */
function brightDisc(c, { x, y, r, flat, turn, lit = 1, shines = 1, deep = 0, glow = 0.7 }) {
  turbine(c, x, y, r, { turn, blur: 0.62, squash: flat, lean: Math.PI / 2, deep, lit, glow });
  if (shines <= 0) return;
  form(c, limb(Array.from({ length: 73 }, (_, i) => { const a = (i / 72) * TURN; return [x + 0.985 * r * Math.cos(a), y + 0.985 * r * flat * Math.sin(a)]; }), Array.from({ length: 73 }, (_, i) => (1.2 + 3.4 * Math.max(0, Math.sin((i / 72) * TURN + Math.PI + 0.5))) * (r / 398)), 144), rgba('#e9feff', 0.95 * shines));
  halo(c, x, y, 0.92 * r, '#bff6ff', 0.5 * shines, { flat, grain: 0.5 });
  halo(c, x, y, 0.3 * r, '#ffffff', 0.55 * shines, { flat, grain: 0.3 });
}
/** Where it is once it has risen */
function risen(t, p, top) {
  const rise = smooth(p.better - 0.1, p.better + 0.62, t);
  return { rise, x: NEXT.x, y: mix(WHEEL.y - top, NEXT.y, rise) + rise * 9 * Math.sin((t - p.better) * 1.25), r: mix(390, NEXT.r, rise), flat: mix(WHEEL.flat, NEXT.flat, rise) };
}
function successor(c, t, p, turn, top) {
  const glazed = smooth(p.successor + 0.42, p.better + 0.02, t); // the glaze runs from the middle to the edge
  if (glazed <= 0) return;
  const { rise, x, y, r, flat } = risen(t, p, top);
  c.save();
  if (glazed < 1) {
    c.beginPath();
    c.ellipse(x, y, r * glazed + 1, (r * glazed + 1) * flat, 0, 0, TURN);
    c.clip();
  }
  brightDisc(c, { x, y, r, flat, turn, deep: 30 * rise, lit: mix(0.25, 1, s2(lin(p.better - 0.16, p.better + 0.2, t))), shines: s2(lin(p.better - 0.12, p.better + 0.24, t)), glow: 0.7 * rise });
  c.restore();
}

/** Drops of wet clay that fly off at BETTER */
function splash(c, t, p) {
  const random = prng(128);
  for (let i = 0; i < 46; i++) {
    const [when, angle, fast, up, size] = [p.better - 0.12 + 0.16 * random(), random() * TURN, 420 + 640 * random(), 240 + 420 * random(), 3 + 6 * random()];
    const age = t - when;
    if (age <= 0 || age > 1.1) continue;
    const [x, y] = [WHEEL.x + Math.cos(angle) * (330 + fast * age), WHEEL.y - 330 + 0.3 * Math.sin(angle) * (330 + fast * age) - up * age + 900 * age * age];
    if (y > 1000) continue;
    form(c, limb([[x, y], [x - Math.cos(angle) * fast * 0.022, y - (0.3 * Math.sin(angle) * fast - up + 1800 * age) * 0.02]], [size, size * 0.3], 8), i % 3 ? '#e4c3b4' : '#8fe6ff');
  }
}

/** The clay comes down out of the question mark. Returns how much of it has arrived */
function pours(t, p) { return smooth(p.he + 0.34, p.he + 1.04, t); }
const markPlaces = (count) => written('?', MARK.x - 0.28 * MARK.high, MARK.y + 0.032 * MARK.high, MARK.high, count);
/** The question mark in front of everything: smoke that becomes clay and slides down its own curve into the dot. In px of the screen */
export function meltingMark(ctx, t, p, hourTones, seen) {
  const flows = lin(p.he + 0.14, p.he + 1.0, t);
  if (flows >= 1) return;
  const count = 720;
  const wheel = W / 2 + ((WHEEL.x - seen.x) * FULL.r) / seen.r;
  const aside = (wheel - MARK.x) * s2(lin(0.05, 0.4, flows));
  const places = markPlaces(count);
  const own = natures();
  const dotFrom = places.findIndex(([, y], i) => i > 40 && y > MARK.y - 0.12 * MARK.high && i > count * 0.86);
  const clayish = Math.round(s2(lin(p.he - 0.25, p.he + 0.3, t)) * 8) / 8;
  const tones = hourTones.map((colour, i) => step(colour, ['#7a4f78', '#d3b0a4', '#ffe9d2'][i], clayish, 8));
  const puffs = [];
  places.forEach(([x, y], i) => {
    const n = own[i];
    const r0 = 0.082 * MARK.high * n.size;
    let [px, py, r, a] = [x, y, r0, 1];
    if (i < dotFrom) { // along the curve, the lower end first
      const way = dotFrom * flows ** 1.5 * 1.25;
      const at = i + way;
      if (at < dotFrom - 1) { const k = Math.floor(at); px = mix(places[k][0], places[k + 1][0], at - k); py = mix(places[k][1], places[k + 1][1], at - k); }
      else { const fall = clamp((at - dotFrom + 1) / 90); px = MARK.x + (0.5 - n.a) * 60 * fall; py = mix(places[dotFrom - 1][1], MARK.y + 6, fall ** 1.6); a = fall >= 1 ? 0 : 1; }
      px += 9 * Math.sin(py * 0.02 + t * 5) * lin(0, 0.3, flows);
    } else a = 1 - s2(lin(0.55, 0.85, flows));
    px += aside * lin(-0.6, 0.75, (py - MARK.y) / MARK.high + 1); // its lower end follows the wheel
    if (a > 0) puffs.push([px + n.dx * r * 0.45, py + n.dy * r * 0.45 + 1.6 * Math.sin(t * 1.5 + n.beat) * (1 - flows), r, a]);
  });
  smoke(ctx, puffs, { tones, sun: [mix(0.4, -0.5, clayish), 0.75 - 1.1 * clayish] });
}

const turnOf = (t, p) => turned(t, [[p.machine - 0.3, 0], [p.machine + 0.7, 9], [p.better, 11], [p.better + 1.2, 4.5]]);
/** The whole room. seen = the circle of it that fills the picture; inside = draws the picture behind the window, in px of the screen (1920 × 1080) */
export function workshop(ctx, t, p, seen, inside, { lump = pours(t, p), disc = true } = {}) {
  const lights = s2(lin(p.better - 0.16, p.better + 0.3, t));
  const pulse = 1 + 0.035 * Math.sin(t * 2.2);
  const lit = lights * pulse;
  const turn = turnOf(t, p);
  through(ctx, seen, FULL, (c) => {
    room(c, lit);
    pane(c, (q) => { q.save(); q.translate(PANE.x, PANE.y); q.scale(PANE.w / W, PANE.h / H); withUnit(PANE.w / W, () => inside(q)); q.restore(); });
    shelves(c, lit);
    const warm = 1;
    watchman(c, t, p, lights);
    table(c, 0.25 * s2(lin(p.machine - 0.2, p.machine + 0.4, t)) + 0.75 * lights, warm, smooth(p.he + 0.5, p.he + 0.86, t)); // the words come when the camera has arrived
    const { x, y, r, flat } = WHEEL;
    turbine(c, x, y, r, { turn: turn * 1.15, blur: 0.5 * s2(lin(p.machine, p.machine + 0.6, t)), squash: flat, lean: Math.PI / 2, deep: 26, lit: 0.28 + 0.34 * s2(lin(p.machine - 0.1, p.machine + 0.4, t)) * (1 - 0.7 * lights), glow: 0.5 });
    const now = shape(t, p, Math.max(0.001, lump));
    if (lump > 0.02) {
      c.save();
      c.translate(x + 2.5 * Math.sin(turn) * (1 - now.falls) * s2(lin(p.machine, p.machine + 0.2, t)), y - 2);
      clayBody(c, t, turn, now, 0.3 + 0.7 * lit, warm);
      c.restore();
    }
    if (disc) successor(c, t, p, turn, now.falls > 0 ? 328 : now.profile.at(-1)[1]);
    splash(c, t, p);
    catOnStool(c, t, p, lights);
  });
}
/** 1.28 */
export function potter(ctx, t, s) {
  const p = potterPlan(s);
  const before = smokePlan(s);
  workshop(ctx, t, p, look(t, p), (c) => c.drawImage(stillEvening(before), 0, 0, W, H));
  if (t < p.he + 1.02) meltingMark(ctx, t, p, NIGHT, look(t, p));
}
const NIGHT = ['#4a3796', '#c9a3dc', '#ffe6c4'];
const LEAVES = 0.3; // seconds before the word HE the camera begins to come out of the window
const stillEvening = (p) => art('the evening through the window', W, H, (c) => eveningWithoutSmoke(c, p.end - LEAVES, p), 1);

/** 1.27 → 1.28: the evening is only what can be seen through a window. The question mark stays in front, and the wheel comes up under it */
export const markToClay = {
  k: 'fn', lead: LEAVES, dur: 1.02,
  fn: (ctx, u, before, after, t, s) => {
    const p = potterPlan(s);
    const evening = smokePlan(s);
    const back = s2(u);
    const seen = zoomBetween(PANE_SEEN, look(t, p), back);
    const named = 1 - s2(lin(0.02, 0.4, u)); // in the small window his name could not be read any more: it goes on the way
    workshop(ctx, t, p, seen, (c) => {
      c.drawImage(stillEvening(evening), 0, 0, W, H);
      if (named <= 0) return;
      c.save();
      c.globalAlpha *= named;
      nameplate(c, t, evening, 0);
      c.restore();
    });
    meltingMark(ctx, t, p, NIGHT, seen);
  },
};
/** 1.28 → 1.29: the camera goes sideways through the wall into the measuring hall. The new disc comes along, opens in the middle and is the ring of last year */
export const discToRing = {
  k: 'fn', lead: 0.34, dur: 1.2,
  fn: (ctx, u, before, after, t, s) => {
    const p = potterPlan(s);
    const next = caliperPlan(s);
    const edge = mix(W + 160, -160, s2(u)); // the cut through the wall
    const seen = look(t, p);
    const inside = (c) => c.drawImage(stillEvening(smokePlan(s)), 0, 0, W, H);
    const k = FULL.r / seen.r;
    const disc = risen(t, p, 328);
    const turns = s2(lin(0.04, 1, u));
    if (edge > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, edge, H);
      ctx.clip();
      ctx.translate(edge - W - 160, 0);
      workshop(ctx, t, p, seen, inside, { disc: false });
      ctx.restore();
    }
    if (edge < W) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(edge, 0, W - edge + 10, H);
      ctx.clip();
      benchBehind(ctx, t, next, benchAt(t, next).cam - edge - 160, false, ringIsLit(turns));
      ctx.restore();
    }
    form(ctx, (c) => c.rect(edge - 46, -10, 92, H + 20), '#3a2158', sh(edge + 60, 0, edge - 10, 0, '#7fdcf0', 0.55), sh(edge - 60, 0, edge - 10, 0, '#120a30', 0.8));
    const [x, y, r] = [W / 2 + (disc.x - seen.x) * k, H / 2 + (disc.y - seen.y) * k, disc.r * k];
    discBecomesRing(ctx, { x, y, r, flat: disc.flat, disc: (c, place) => brightDisc(c, { ...place, turn: turnOf(t, p), deep: 30 * k * (1 - s2(lin(0, 0.6, u))), glow: 0.7 }) }, turns);
    if (edge < W) { // it lands in its hole, and the steel beam slides in front of it
      ctx.save();
      ctx.beginPath();
      ctx.rect(edge, 0, W - edge + 10, H);
      ctx.clip();
      benchFront(ctx, t, next, edge + 160, ringIsLit(turns));
      ctx.restore();
    }
  },
};
void [xo, H, P, timesOf];
