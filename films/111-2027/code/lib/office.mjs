// An office in Tokyo at night. At every desk sits a machine, and in front of them stands the box for their complaints. Metres: x to the right, y up, z away from us.
import {
  canvas, circlePts, clamp, form, halo, H, limb, lin, memo, mix, mixHex, orb, P, plate, prng, rgba, scaled, sh, type, W,
} from '../../../../bausatz/index.mjs';
import { spin, turbine } from './machine.mjs';
import { box, onFace } from './solid.mjs';

const ROOM = { side: 9.4, high: 5.9, wall: 15.5 };
const WINDOW = { low: 0.55, high: 5.4, every: 4.7 };
/** The desks: [x, z], the nearest row first */
export const DESKS = [2.6, 5, 7.4, 9.8, 12.2].flatMap((z) => [-2.5, 2.5, -5.4, 5.4].map((x) => [x, z]));
/** Where the machine of a desk sits */
export const machineAt = ([x, z]) => [x, 1.22, z];

/* ---------- the city behind the window ---------- */

const WIDE = 2600;
/** Tokyo from the 20th floor, HORIZON px from the upper edge, one px = one px of a lens with 1250 px */
const HORIZON = 620;
const city = () => memo('Tokyo at night', () => {
  const [picture, c] = canvas(WIDE, 900);
  const random = prng(41);
  c.drawImage(plate(WIDE, 900, (x, y) => clamp(y / 640) ** 1.6 * (0.72 + 0.28 * Math.exp(-(((x - WIDE / 2) / 900) ** 2))), [[0, '#0b1140', 1], [0.45, '#262b7c', 1], [0.75, '#5b4690', 1], [1, '#b2769a', 1]], { grain: 0.16, step: 6, seed: 5 }), 0, 0, WIDE, 900);
  const house = (x, w, h, tone, lit, share, cell) => {
    form(c, (q) => q.rect(x, HORIZON + 40 - h, w, h + 300), tone, sh(x + w, 0, x + w * 0.35, 0, mixHex(tone, '#0a0f3c', 0.7), 0.85), sh(x, HORIZON + 60, x, HORIZON - h * 0.3, '#7c5a9c', 0.35));
    for (let wy = HORIZON + 40 - h + cell; wy < HORIZON + 200; wy += cell * 1.5) for (let wx = x + cell * 0.8; wx < x + w - cell; wx += cell * 1.35) {
      if (random() < share) form(c, (q) => q.rect(wx, wy, cell * 0.78, cell * 0.8), random() < 0.2 ? P.c1 : lit);
    }
  };
  for (let x = -20; x < WIDE; x += 34 + random() * 40) house(x, 26 + random() * 38, 50 + random() * 78, '#3a3a8e', '#e9b98a', 0.26, 4.6);
  // Tokyo Tower
  scaled(c, WIDE / 2 + 132, HORIZON + 34, 0.78, (q) => {
    halo(q, 0, -150, 240, P.amber, 0.75, { grain: 0.25 });
    const at = (y) => 58 * Math.exp(-y / 92) + 3.2; // half its width at height y
    const bar = (points, width) => form(q, limb(points, points.map(() => width), 6), '#ff9d4f', sh(40, 0, -20, 0, '#a8493a', 0.55));
    for (const side of [-1, 1]) bar(Array.from({ length: 12 }, (_, i) => [side * at(i * 24), -i * 24]), 2.7);
    for (let y = 8, up = 20; y < 236; y += up, up *= 0.93) {
      const next = Math.min(240, y + up);
      bar([[-at(y), -y], [at(next), -next]], 1.1);
      bar([[at(y), -y], [-at(next), -next]], 1.1);
      bar([[-at(y), -y], [at(y), -y]], 1.3);
    }
    for (const [y, w, h] of [[112, 24, 13], [196, 11, 9]]) form(q, (r) => r.roundRect(-w, -y - h, 2 * w, h, 2), '#ffe2b0', sh(0, -y, 0, -y - h, '#c9753f', 0.7));
    bar([[0, -250], [0, -312]], 1.6);
    form(q, circlePts(0, -313, 3.4, 14), P.g0);
  });
  for (let x = -60; x < WIDE; x += 76 + random() * 90) {
    const w = 62 + random() * 70;
    const high = 80 + random() * 130;
    if (Math.abs(x + w / 2 - WIDE / 2 - 132) > 105) house(x, w, high, '#2a2f83', '#ffd28c', 0.42, 7.4);
  }
  return picture;
});

/** Its sign on a roof, as light: on 0..1 */
function sign(c, on) {
  const [x, y] = [WIDE / 2 - 184, HORIZON - 108];
  form(c, (q) => q.rect(x - 126, y + 10, 252, 300), '#232877', sh(x + 126, 0, x - 40, 0, '#10154c', 0.9));
  for (let i = 0; i < 70; i++) if ((i * 7) % 5 < 2) form(c, (q) => q.rect(x - 113 + (i % 14) * 16.6, y + 24 + Math.floor(i / 14) * 17, 9.5, 8.5), '#ffd28c');
  for (const post of [-104, -35, 35, 104]) form(c, (q) => q.rect(x + post - 2, y - 5, 4, 17), '#3d44a6');
  if (on > 0) halo(c, x, y - 32, 240, P.amber, 0.85 * on, { grain: 0.2, flat: 0.6 });
  type(c, 'TOKYO', x, y - 6, { size: 74, font: 'sans', weight: 800, sp: 0.05, color: mixHex('#4a51b4', '#fff0c2', Math.round(on * 10) / 10), align: 'center' });
}

/* ---------- the room ---------- */

/**
 * The empty room with the city in its windows. on(i) 0..1 = light of the machine at desk i · named 0..1 = light in the sign TOKYO · t0 = when the machines start to turn
 * among = [[z, draw(ctx)], …] things that stand between the desks
 */
export function office(ctx, see, t, { on = () => 1, named = 1, t0 = 0, among = [] } = {}) {
  const { side, high, wall } = ROOM;
  form(ctx, (c) => c.rect(-40, -40, W + 80, H + 80), '#1c2270', sh(0, H, 0, H * 0.45, '#0d1148', 0.9)); // the floor
  const deepEnough = (points) => points.every((point) => point[3] > 0.3);
  const quad = (points, colour, ...steps) => {
    const screen = points.map(see);
    if (deepEnough(screen)) form(ctx, screen, colour, ...steps.map((step) => step(screen)));
    return deepEnough(screen);
  };
  if (see.pitch > -0.8) {
    const front = see.at[2] + 1.2;
    const there = clamp((see.pitch + 0.8) / 0.42); // seen from straight above the floor has no depth and no light from the window
    quad([[-side, 0, wall], [side, 0, wall], [side, 0, front], [-side, 0, front]], rgba('#1c2270', there), (q) => sh(...mid(q[2], q[3]), ...mid(q[0], q[1]), '#0c1044', 0.95 * there), (q) => sh(...mid(q[0], q[1]), ...mid(q[1], q[2], 0.4), '#6a5aa6', 0.5 * there));
    // the city, far away: it only moves when we turn
    const [cx, horizon] = see([see.at[0], see.at[1], see.at[2] + 4000]);
    const glass = [[-side, WINDOW.low, wall], [side, WINDOW.low, wall], [side, WINDOW.high, wall], [-side, WINDOW.high, wall]].map(see);
    if (deepEnough(glass)) {
      ctx.save();
      ctx.beginPath();
      glass.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.clip();
      scaled(ctx, cx, horizon, see.f / 1250, (c) => {
        c.translate(-WIDE / 2, -HORIZON);
        c.drawImage(city(), 0, 0);
        sign(c, named);
      });
      ctx.restore();
    }
    const dark = '#141958';
    quad([[-side, 0, wall], [side, 0, wall], [side, WINDOW.low, wall], [-side, WINDOW.low, wall]], '#232986', (q) => sh(...mid(q[0], q[1]), ...mid(q[2], q[3]), dark, 0.9));
    quad([[-side, WINDOW.high, wall], [side, WINDOW.high, wall], [side, high, wall], [-side, high, wall]], dark);
    for (let x = -side + WINDOW.every; x < side - 1; x += WINDOW.every) quad([[x - 0.08, WINDOW.low, wall], [x + 0.08, WINDOW.low, wall], [x + 0.08, WINDOW.high, wall], [x - 0.08, WINDOW.high, wall]], '#171c5e');
    quad([[-side, WINDOW.low - 0.05, wall - 0.25], [side, WINDOW.low - 0.05, wall - 0.25], [side, WINDOW.low + 0.02, wall], [-side, WINDOW.low + 0.02, wall]], '#6a70cc');
    for (const which of [-1, 1]) quad([[which * side, 0, wall], [which * side, high, wall], [which * side, high, front], [which * side, 0, front]], '#1b2069', (q) => sh(...mid(q[2], q[3]), ...mid(q[0], q[1]), '#0a0e3c', 0.95));
    quad([[-side, high, wall], [side, high, wall], [side, high, front], [-side, high, front]], '#12174f', (q) => sh(...mid(q[2], q[3]), ...mid(q[0], q[1]), '#080b32', 0.95));
    for (const x of [-4, 0, 4]) for (let z = wall - 1.6; z > front; z -= 2.4) quad([[x - 0.75, high - 0.01, z], [x + 0.75, high - 0.01, z], [x + 0.75, high - 0.01, z - 0.5], [x - 0.75, high - 0.01, z - 0.5]], '#262c80'); // dark lamps in the ceiling
  }
  const things = [...DESKS.map((desk, i) => [desk[1], (c) => drawDesk(c, see, t, desk, i, on(i), t0)]), ...among];
  for (const [, draw] of things.sort(([one], [other]) => other - one)) draw(ctx);
}
const mid = ([ax, ay], [bx, by], share = 0.5) => [mix(ax, bx, share), mix(ay, by, share)];

/** One desk with its machine: a glowing disc on a foot, a pile of paper and a cup */
function drawDesk(ctx, see, t, [x, z], i, lit, t0) {
  const to = ([out, up, right]) => see([x + right, up, z - out]);
  const from = [z - see.at[2], see.at[1], see.at[0] - x];
  const [cx, cy, k, deep] = to([0, 1.22, 0]);
  if (deep < 0.6 || cx < -260 || cx > W + 260) return;
  const [fx, fy] = to([0.2, 0, 0]);
  if (lit > 0) halo(ctx, fx, fy, 1.7 * k, P.c2, 0.5 * lit, { flat: 0.3, grain: 0.25 });
  const rise = (hex, alpha = 0.9) => (q) => sh(...mid(q[2], q[3]).slice(0, 2), ...mid(q[0], q[1]).slice(0, 2), hex, alpha);
  const glow = mixHex('#4a52b8', '#a8ecff', 0.75 * Math.round(lit * 5) / 5);
  box(ctx, to, from, [[-0.34, 0.3], [0, 0.7], [-0.78, 0.78]], { out: ['#2f3695', rise('#10154c')], left: '#1b2068', right: '#1b2068' });
  box(ctx, to, from, [[-0.4, 0.4], [0.7, 0.76], [-0.88, 0.88]], { out: '#7d86e2', left: '#4a51ac', right: '#4a51ac', top: [glow, (q) => sh(...mid(q[2], q[3]), ...mid(q[0], q[1]), '#4a52b8', 0.6)] });
  const random = prng(90 + i);
  const pile = 0.03 + 0.12 * random();
  box(ctx, to, from, [[-0.12, 0.16], [0.76, 0.76 + pile], [0.52, 0.76]], { out: ['#cfd3f6', rise('#7a80d0', 0.7)], left: '#8f96e0', right: '#8f96e0', top: P.cream });
  box(ctx, to, from, [[-0.02, 0.09], [0.76, 0.88], [-0.72, -0.61]], { out: ['#8f6ab8', rise('#3b2f6e')], left: '#4c3d8e', right: '#4c3d8e', top: '#c9b8ec' });
  const [bx, by] = to([0, 0.76, 0]);
  form(ctx, (c) => c.ellipse(bx, by, 0.2 * k, 0.055 * k, 0, 0, 7), '#141958');
  form(ctx, (c) => c.rect(bx - 0.035 * k, cy, 0.07 * k, by - cy), '#141958');
  turbine(ctx, cx, cy, 0.41 * k, { turn: spin(t + i * 0.7, t0 + i * 0.03, 5.2, 0.9), blur: 0.35 * lit, lit: 0.12 + 0.88 * lit, glow: 0.55 * lit });
}

/* ---------- the box ---------- */

/** Metres. Its middle stands at x = 0, z = 0. from: where its wood begins, below that it stands on a dark block */
export const BOX = { wide: 1.02, deep: 0.62, from: 0.46, seam: 1.1, high: 1.24, slot: { half: 0.17, slim: 0.0535, rim: 0.05 } };

/**
 * The wooden box for complaints: a lid with a brass slot, a padlock, a name plate.
 * word 0..1 = what stands on the plate, struck on · lamp 0..1 = the beam of warm light that falls on it from the upper left
 */
export function complaintBox(ctx, see, { word = 1, lamp = 1, text = 'COMPLAINTS' } = {}) {
  const to = ([out, up, right]) => see([right, up, -out]);
  const from = [-see.at[2], see.at[1], see.at[0]];
  const { wide, deep, seam, high, slot } = BOX;
  const [half, front] = [wide / 2, deep / 2];
  const [fx, fy, k, away] = to([0, 0, 0]);
  const onTheFloor = lin(-1.34, -0.9, see.pitch); // straight from above the lid hides its light and its shadow
  if (onTheFloor > 0 && away > 0.3) {
    halo(ctx, fx, fy, 2.3 * k, P.amber, 0.6 * lamp * onTheFloor, { flat: 0.32, grain: 0.35 });
    form(ctx, [[-0.2, half - 0.1], [-0.2, 1.7], [0.35, 1.9], [front, half - 0.1]].map(([out, right]) => to([out, 0, right])), rgba('#0b0e34', 0.55 * onTheFloor)); // its shadow falls to the right
  }
  const rise = (hex, alpha = 0.9, share = 1) => (q) => { const [a, b] = [mid(q[2], q[3]), mid(q[0], q[1])]; return sh(a[0], a[1], mix(a[0], b[0], share), mix(a[1], b[1], share), hex, alpha); };
  const sink = (hex, alpha, share) => (q) => { const [a, b] = [mid(q[0], q[1]), mid(q[2], q[3])]; return sh(a[0], a[1], mix(a[0], b[0], share), mix(a[1], b[1], share), hex, alpha); };
  const wood = { out: ['#bf7946', rise('#5a2c36', 0.9), sink('#ffd9a0', 0.55 * lamp, 0.4)], left: ['#7d4838', rise('#2a1636')], right: ['#5f3335', rise('#2a1636')] };
  box(ctx, to, from, [[-front + 0.06, front - 0.06], [0, BOX.from], [-half + 0.08, half - 0.08]], { out: ['#1c2168', rise('#0b0e34')], left: '#12164e', right: '#12164e' });
  box(ctx, to, from, [[-front, front], [BOX.from, seam], [-half, half]], wood);
  const lit = (radius) => 0.7 * lamp * clamp((2400 - radius) / 1200); // right above the lid the grain of its light would show
  box(ctx, to, from, [[-front - 0.018, front + 0.018], [seam, high], [-half - 0.018, half + 0.018]], {
    out: ['#dc9a5c', rise('#8a4a3c', 0.8), sink('#ffe2b0', 0.7 * lamp, 0.8)], left: '#8a4a3c', right: '#6b3a38',
    top: ['#cf8a52', (q) => sh(...mid(q[0], q[1]), ...mid(q[2], q[3], 0.5), '#8a4a3c', 0.5), (q) => { const radius = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]) * 0.45; return orb(...mid(mid(q[0], q[1]), mid(q[2], q[3])), radius, '#ffdba0', lit(radius)); }],
  });
  if (from[1] > high) onFace(ctx, to, [0, high, 0], (c) => {
    const [long, slim, rim] = [slot.half * 100, slot.slim * 100, slot.rim * 100];
    form(c, (q) => q.roundRect(-long - rim, -slim - rim, 2 * (long + rim), 2 * (slim + rim), 1.4), '#ffd9a0', sh(0, slim + rim, 0, -slim, P.g3, 0.55));
    for (const side of [-1, 1]) form(c, circlePts(side * (long + rim * 0.55), 0, 0.9, 16), P.g4);
    form(c, (q) => q.rect(-long, -slim, 2 * long, 2 * slim), '#0b0e34');
  }, [1, 0, 0]);
  if (from[0] < front + 0.1) return;
  onFace(ctx, to, [front, seam, 0], (c) => {
    const [w, h] = [half * 100, (seam - BOX.from) * 100];
    form(c, (q) => q.rect(-w, 0, 2 * w, 1.4), rgba('#3a1a2c', 0.75)); // the shadow of the lid
    form(c, (q) => q.rect(-w, h * 0.64, 2 * w, 0.8), rgba('#5a2c36', 0.7)); // two boards
    for (const side of [-1, 1]) for (const y of [0, h]) form(c, [[side * w, y], [side * (w - 11), y], [side * w, y + (y ? -11 : 11)]], P.g3, sh(side * w, y, side * (w - 8), y ? y - 8 : y + 8, P.g4, 0.8)); // brass corners
    // the plate, blank until the word is struck on it
    c.save();
    c.translate(0, h * 0.42);
    form(c, (q) => q.roundRect(-43.4, -11.4, 88, 24, 1.8), rgba('#5a2c36', 0.6));
    form(c, (q) => q.roundRect(-44, -12, 88, 24, 1.8), P.cream, sh(0, 12, 0, -4, '#d8b98a', 0.8));
    for (const x of [-41.6, 41.6]) for (const y of [-9.6, 9.6]) form(c, circlePts(x, y, 0.8, 12), '#8a5a3c');
    if (word > 0) {
      c.globalAlpha *= clamp(word * 3);
      const press = mix(1.14, 1, clamp(word));
      scaled(c, 0, 4.1 * press, press, (q) => type(q, text, 0, 0, { size: 11.2, font: 'sans', weight: 800, sp: 0.02, color: '#1a1f66', align: 'center' }));
    }
    c.restore();
  });
  // hasp and padlock over the seam
  onFace(ctx, to, [front + 0.02, seam, 0], (c) => {
    form(c, (q) => q.roundRect(-3.2, -9, 6.4, 13, 1), P.g3, sh(3.2, 0, -2, 0, P.g4, 0.8));
    form(c, (q) => { q.arc(0, 3.4, 3.1, Math.PI, 0); q.lineTo(3.1, 6.4); q.lineTo(1.9, 6.4); q.lineTo(1.9, 3.4); q.arc(0, 3.4, 1.9, 0, Math.PI, true); q.lineTo(-1.9, 6.4); q.lineTo(-3.1, 6.4); q.closePath(); }, '#c3c9ff');
    form(c, (q) => q.roundRect(-4.6, 5.4, 9.2, 7.6, 1.4), P.g2, sh(4.6, 13, -3, 6, P.g4, 0.9));
    form(c, circlePts(0, 8.6, 1, 12), '#3a1a2c');
  });
}

/** The beam that falls on the box: draw it last. there 0..1 */
export function beam(ctx, see, there = 1) {
  if (there <= 0) return;
  const { wide, deep, high } = BOX;
  const lamp = see([-5.2, 6.4, -0.6]);
  const [left, right] = [see([-wide / 2 - 0.02, high, -deep / 2]), see([wide / 2 + 0.02, high, deep / 2])];
  if ([lamp, left, right].some((point) => point[3] < 0.3)) return;
  const light = ctx.createLinearGradient(lamp[0], lamp[1], (left[0] + right[0]) / 2, (left[1] + right[1]) / 2);
  light.addColorStop(0, rgba('#ffc27a', 0.34 * there));
  light.addColorStop(1, rgba('#ffc27a', 0.1 * there));
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  form(ctx, [[lamp[0] - 20, lamp[1] + 30], [lamp[0] + 40, lamp[1] - 50], right, left], light);
  ctx.restore();
}

/* ---------- the notes ---------- */

/** A sheet of paper in the room. at = its middle, along and across = its two half axes in metres, turned = dark side towards us */
export function note(ctx, see, at, along, across, { tone = P.cream, lines = true } = {}) {
  const point = (a, b) => see(at.map((value, i) => value + a * along[i] + b * across[i]));
  const corners = [point(-1, -1), point(1, -1), point(1, 1), point(-1, 1)];
  if (corners.some((corner) => corner[3] < 0.1)) return;
  const area = corners.reduce((sum, [x, y], i) => { const [nx, ny] = corners[(i + 1) % 4]; return sum + x * ny - nx * y; }, 0) / 2;
  const light = clamp(0.5 + 0.5 * Math.abs(area) / (4 * Math.hypot(...along) * Math.hypot(...across) * corners[0][2] ** 2));
  form(ctx, corners, mixHex('#a79ac4', tone, light), sh(corners[2][0], corners[2][1], mix(corners[2][0], corners[0][0], 0.7), mix(corners[2][1], corners[0][1], 0.7), '#c9a98e', 0.5));
  if (lines && Math.abs(area) > 1500) for (const [row, end] of [[-0.45, 0.6], [-0.1, 0.72], [0.25, 0.3]]) {
    const [a, b] = [point(-0.72, row), point(end, row)];
    form(ctx, limb([a, b], [Math.max(1, a[2] * 0.0045), Math.max(1, b[2] * 0.0045)], 4), '#4a4fa4');
  }
}
