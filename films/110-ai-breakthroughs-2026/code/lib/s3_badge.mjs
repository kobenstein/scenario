// Place six, rows 3.28 and 3.29: the ID cards of the web.
// A bank hall by day, two counters alike down to the potted plant. In front of the left one hangs its ID card. The camera goes round the right one: it is made of cardboard, and somebody sits behind it and holds it up.
// Then the camera flies past you at the card, the card multiplies to the horizon, a wave hangs up new ones. Night falls, and in front of it all is your phone.
// World: px, origin on the floor between the counters, X to the right, Y up, Z towards us for somebody who stands in front of them. This time with a real eye: `put` knows where it stands.
import {
  art, blob, c3i, c3o, clamp, form, H, halo, kf, lin, memo, mix, mixHex, orb, P, personF, personS, personT, prng, q4, ring, s2, scaled, sh, soft, type, W,
} from '../../../../bausatz/index.mjs';
import { crowd, GOLD, LINE, WHO } from './look.mjs';
import { inHand, SCREEN, update } from './phone.mjs';
import { crack, jagged, lockWithout, sixOnWheel, wheel, wheelsThatStay } from './s3_lock.mjs';
import * as my from './s3_parts.mjs';

const COUNTER = { w: 560, h: 740, deep: 420, desk: 254, glass: 606 };
const REAL = [-750, -190]; // from, to in X
const FAKE = [190, 750];
const DISC = { y: 366, r: 58 }; // the round window to speak through
const CARD = { at: [-262, 436, 292], w: 270, h: 330 };
const YOU = [600, 330]; // X, Z
const CROOK = [540, -196];
const BODY = 430;
const FAR_WALL = -4200;
const NEAR = 70;
/** Late sun through high windows in a hall of dark plum marble */
const DAY = { haze: '#3b2348', roof: '#1e1029' };

const when = (s) => memo('moments of the badge', () => ({
  hall: s.r('3.28'), crack: s.w('risk') + 0.04, go: s.w('that proves') - 0.08, round: s.w('really') + 0.3, fly: s.we('your bank') - 0.36, close: s.w('Those cards') + 0.55,
  more: s.w('Those cards') + 0.12, rise: s.w('are now') - 0.04, swap: s.w('swapped') - 0.02, horizon: s.we('all over the web') + 0.1,
  night: s.w('so when') - 0.1, phone: s.w('when your phone') - 0.1, asks: s.w('asks to install') - 0.06, question: s.w('install an update') - 0.1, let: s.w('let it'), press: s.w('let it') + 0.22,
}));

// ── the eye ──
/** put([X, Y, Z]) → [x, y, px per unit, depth] for an eye over the point `at` of the floor that looks in direction a: 0 = at the counters, Math.PI / 2 = along them to the left */
function eye({ at: [ex, ez], a, f, high = 400, horizon = 500 }) {
  const [cos, sin] = [Math.cos(a), Math.sin(a)];
  const put = ([X, Y, Z]) => {
    const depth = (ex - X) * sin + (ez - Z) * cos;
    const k = f / Math.max(NEAR, depth);
    return [W / 2 + ((X - ex) * cos - (Z - ez) * sin) * k, horizon - (Y - high) * k, k, depth];
  };
  return Object.assign(put, { at: [ex, ez], a, horizon });
}
/** The camera: first so far away that nothing gives the fake away, then close and round it, then through the gap between you and the cardboard, then up over the field of cards */
function cameraAt(t, m) {
  const go = s2(lin(m.go, m.round, t));
  const fly = s2(lin(m.fly, m.close, t));
  const rise = s2(lin(m.rise, m.rise + 1.35, t));
  const a = mix(1.625 * go, Math.PI / 2, fly);
  const far = 1 / mix(1 / 5000, 1 / 1330, go) - 60 * lin(m.round, m.fly, t);
  const near = 1 + 0.022 * lin(m.hall, m.go, t);
  const from = [470 * go + far * Math.sin(a), -40 * go + far * Math.cos(a)];
  const over = 1230 - 150 * s2(lin(m.rise + 0.6, m.phone + 0.5, t));
  const at = [mix(mix(from[0], 470, fly), over, rise), mix(from[1], CARD.at[2], fly)];
  return eye({ at, a, f: mix(far * near * mix(1, 1.13, go), 1500, Math.max(fly, rise)), high: mix(400, 980, rise), horizon: mix(500, 170, rise) });
}
/** A drawing on a flat side: from its upper left corner `origin`, `along` = its whole width in the world, `down` = its whole height. Cut into tiles, so that near and far come out right */
function flat(ctx, put, origin, along, down, picture, strips = 24, rows = 6) {
  const [wide, high] = [picture.width / strips, picture.height / rows];
  const place = (u, v) => put(origin.map((value, i) => value + along[i] * u + down[i] * v));
  for (let i = 0; i < strips; i++) {
    for (let k = 0; k < rows; k++) {
      const [u, v] = [(i + 0.5) / strips, (k + 0.5) / rows];
      const [left, right, top, foot, middle] = [place(i / strips, v), place((i + 1) / strips, v), place(u, k / rows), place(u, (k + 1) / rows), place(u, v)];
      if (Math.min(left[3], right[3]) <= NEAR) continue;
      ctx.save();
      ctx.transform((right[0] - left[0]) / wide, (right[1] - left[1]) / wide, (foot[0] - top[0]) / high, (foot[1] - top[1]) / high, middle[0], middle[1]);
      const [more, below] = [i < strips - 1 ? 1.2 : 0, k < rows - 1 ? 1.2 : 0]; // a little overlap hides the seams
      ctx.drawImage(picture, i * wide, k * high, wide + more, high + below, -wide / 2, -high / 2, wide + more, high + below);
      ctx.restore();
    }
  }
}
/** A shape on the floor or on a wall. Parts behind the eye are left out */
function ground(ctx, put, corners, colour, ...steps) {
  const points = corners.map(put);
  if (points.every(([, , , depth]) => depth > NEAR)) form(ctx, points, colour, ...steps);
}

// ── the hall ──
const COLUMNS = [-3300, -2500, -1700, -900, 0, 900, 1800].flatMap((X) => [-1050, -1900].map((Z) => [X, Z])).concat([-3300, -2500, -1700].flatMap((X) => [[X, 1150], [X, 2000]]));
const columnArt = (far) => art(`column in the bank ${far}`, 240, 3200, (c) => {
  const [base, lit, dark] = [['#75496f', '#ffd9bd', '#2b1638'], ['#4c2d54', '#a06f86', '#28153a']][far];
  form(c, [[30, 0], [210, 0], [210, 3130], [30, 3130]], base, sh(16, 0, 130, 0, lit, 1), sh(236, 0, 120, 0, dark, 0.9));
  for (let i = 0; i < 6; i++) form(c, [[48 + 27 * i, 0], [55 + 27 * i, 0], [55 + 27 * i, 3110], [48 + 27 * i, 3110]], i < 3 ? 'rgba(255,226,196,.2)' : 'rgba(30,14,44,.3)');
  form(c, [[8, 3130], [232, 3130], [232, 3200], [8, 3200]], base, sh(0, 0, 150, 0, lit, 1), sh(240, 0, 120, 0, dark, 0.9));
}, 0.5);
/** High windows in the wall at the far left end: we only see them when the camera has come round */
function windows(ctx, put, wallX) {
  const wall = (z0, z1, y0, y1) => [[wallX, y0, z0], [wallX, y0, z1], [wallX, y1, z1], [wallX, y1, z0]];
  ground(ctx, put, wall(6000, -6000, 0, 4200), '#3a2147');
  if (put([wallX, 0, 0])[0] < -2600) return;
  for (let i = -5; i <= 5; i++) {
    const Z = 940 * i - 60;
    const bow = Array.from({ length: 13 }, (_, k) => [wallX, 2050 + 290 * Math.sin((Math.PI * k) / 12), Z + 290 * Math.cos((Math.PI * k) / 12)]);
    ground(ctx, put, [[wallX, 330, Z + 290], ...bow, [wallX, 330, Z - 290]], '#ffe6c6');
    for (const z of [-100, 100]) ground(ctx, put, wall(Z + z - 9, Z + z + 9, 330, 2300), '#8b5d74');
    for (const y of [900, 1480, 2050]) ground(ctx, put, wall(Z - 290, Z + 290, y - 9, y + 9), '#8b5d74');
  }
}
/** Walls, floor, light and columns. wallX = where the wall with the windows stands: when the cards multiply it runs away to the horizon */
function hall(ctx, put, wallX, columns) {
  form(ctx, [[-50, -50], [W + 50, -50], [W + 50, H + 50], [-50, H + 50]], DAY.haze, sh(0, put.horizon + 60, 0, -120, DAY.roof, 0.85));
  const round = lin(0.35, 1.2, put.a);
  if (round < 1) { // the long wall behind the counters, with niches
    const wall = (x0, x1, y0, y1) => [[x0, y0, -2900], [x1, y0, -2900], [x1, y1, -2900], [x0, y1, -2900]];
    ground(ctx, put, wall(-4200, 4200, 0, 4200), '#472950', sh(0, 0, W, 0, '#7d5068', 0.55), sh(0, put.horizon, 0, -60, DAY.roof, 0.8));
    for (let i = -4; i <= 4; i++) {
      const X = 900 * i + 450;
      ground(ctx, put, [[X - 270, 260, -2900], ...Array.from({ length: 13 }, (_, k) => [X - 270 * Math.cos((Math.PI * k) / 12), 1900 + 270 * Math.sin((Math.PI * k) / 12), -2900]), [X + 270, 260, -2900]], '#2e1a3c');
    }
  }
  if (put.a > 0.2) windows(ctx, put, wallX);
  form(ctx, [[-50, put.horizon + 1], [W + 50, put.horizon + 1], [W + 50, H + 50], [-50, H + 50]], '#4d2c52', sh(0, H + 60, 0, put.horizon + 160, '#2a1635', 0.8));
  const TILE = 300;
  ctx.beginPath();
  for (let i = -14; i < 10; i++) {
    for (let k = -10; k < 7; k++) {
      if ((i + k) % 2) continue;
      const corners = [[i, k], [i + 1, k], [i + 1, k + 1], [i, k + 1]].map(([X, Z]) => put([X * TILE, 0, Z * TILE]));
      if (corners.some(([, y, , depth]) => depth <= NEAR || y < put.horizon + 8)) continue;
      corners.forEach(([x, y], n) => (n ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
    }
  }
  ctx.fillStyle = 'rgba(122,78,112,.42)';
  ctx.fill();
  for (let i = -4; i <= 4; i++) { // the light of the windows on the floor
    const Z = 940 * i - 60;
    ground(ctx, put, [[wallX + 500, 0, Z + 210], [900, 0, Z + 300], [900, 0, Z - 300], [wallX + 500, 0, Z - 210]], 'rgba(255,206,164,.5)');
  }
  if (columns <= 0) return;
  const seen = COLUMNS.map(([X, Z]) => ({ X, Z, spot: put([X, 0, Z]) })).filter(({ spot: [x, , k, depth] }) => depth > 700 && x > -300 * k && x < W + 300 * k).sort((a, b) => b.spot[3] - a.spot[3]);
  for (const { Z, spot: [x, y, k] } of seen) ctx.drawImage(columnArt(Math.abs(Z) > 1500 ? 1 : 0), x - 120 * k, y - 3200 * k + 3400 * k * (1 - columns), 240 * k, 3200 * k);
}
/** A long shadow on the floor: the light comes from the windows, so all of them run in X */
const shadow = (ctx, put, X, Z, half, long, a = 0.42) => ground(ctx, put, [[X, 0, Z + half], [X + long, 0, Z + half * 1.25], [X + long, 0, Z - half * 1.25], [X, 0, Z - half]], `rgba(24,10,38,${Math.min(0.8, a * 1.7)})`);

// ── a counter ──
/** The disc with holes, its middle in the origin */
function grille(c, r = DISC.r) {
  form(c, (q) => q.arc(0, 0, r, 0, 7), '#8d9bdb', sh(-r, -r, r * 0.3, r * 0.3, '#f2f5ff', 1), sh(r, r, 0, 0, '#3b4a9e', 0.9));
  form(c, (q) => q.arc(0, 0, r * 0.8, 0, 7), '#5b6bbd', sh(r * 0.8, r * 0.8, -r * 0.4, -r * 0.4, '#a9b8f2', 0.8));
  c.fillStyle = '#141b52';
  c.beginPath();
  for (const [count, at] of [[1, 0], [6, 0.32], [11, 0.61]]) {
    for (let i = 0; i < count; i++) {
      const angle = (2 * Math.PI * i) / count;
      const [x, y] = [at * r * Math.cos(angle), at * r * Math.sin(angle)];
      c.moveTo(x + r * 0.085, y);
      c.arc(x, y, r * 0.085, 0, 7);
    }
  }
  c.fill();
}
/** Back wall of the room behind the glass: warm, with folders on shelves. 560 × 740, the upper edge is the roof */
function office(c, w) {
  form(c, [[0, 0], [w, 0], [w, 740], [0, 740]], '#f3bd7c', sh(0, 60, 0, 420, '#ffe9bf', 1), sh(0, 620, 0, 330, '#b0673f', 0.8));
  const random = prng(4);
  for (const y of [250, 352]) {
    form(c, [[34, y], [w - 34, y], [w - 34, y + 9], [34, y + 9]], '#8d5038');
    for (let x = 44; x < w - 70;) {
      const wide = 12 + 12 * random();
      const tall = 48 + 26 * random();
      if (random() < 0.86) form(c, [[x, y - tall], [x + wide, y - tall], [x + wide, y], [x, y]], ['#7a3f52', '#2f3f8f', '#a5583a', '#5b4a9c', '#3f6f7a', '#f0d9a8'][Math.floor(6 * random())], sh(x - 4, 0, x + wide * 0.6, 0, '#ffe2b0', 0.35));
      x += wide + 3 + (random() < 0.12 ? 26 : 0);
    }
  }
}
const clerkLook = crowd(6);
const clerkAt = { back: 170, foot: 66 };
/** Wood and glass of one side, w × 740. The glass stays open, only its shine is there */
function frame(c, w, sign) {
  const { glass, desk, h } = COUNTER;
  const [top, foot] = [h - glass, h - desk];
  form(c, [[26, top], [w - 26, top], [w - 26, foot], [26, foot]], 'rgba(214,226,255,.13)');
  for (const [x, wide] of [[0.3, 46], [0.39, 14], [0.78, 60]]) form(c, [[w * x, top], [w * x + wide, top], [w * x + wide - 150, foot], [w * x - 150, foot]].map(([px, py]) => [clamp(px, 26, w - 26), py]), 'rgba(255,255,255,.17)');
  form(c, [[0, 0], [w, 0], [w, 118], [0, 118]], '#1b2768', sh(0, -30, 0, 60, '#5468c6', 0.8), sh(-20, 0, w * 0.34, 0, '#7d92ea', 0.6));
  form(c, [[-4, 118], [w + 4, 118], [w + 4, top], [-4, top]], '#e9dfc9', sh(0, 112, 0, 128, '#fffdf4', 1), sh(w, 0, w * 0.4, 0, '#a08fb0', 0.5));
  if (sign) type(c, 'YOURBANK.COM', w / 2, 84, { size: 72, font: 'serif', align: 'center', color: '#f6efdd' });
  for (const x of [0, w - 26]) form(c, [[x, top], [x + 26, top], [x + 26, foot], [x, foot]], '#24327f', sh(x - 6, 0, x + 18, 0, '#8ca0f0', 0.9));
  form(c, [[0, foot + 22], [w, foot + 22], [w, h], [0, h]], '#22307c', sh(-30, foot, w * 0.45, foot + 60, '#5b70d0', 0.75), sh(0, h + 40, 0, foot + 90, '#121a52', 0.8));
  const panels = w > 500 ? [[36, 230], [w / 2 - 6, 230]] : [[36, w - 72]];
  for (const [x, wide] of panels) {
    form(c, [[x, foot + 50], [x + wide, foot + 50], [x + wide, h - 46], [x, h - 46]], '#1a266a', sh(x + wide + 10, 0, x + wide - 26, 0, '#6d82df', 0.8), sh(0, h - 38, 0, h - 66, '#6d82df', 0.8));
  }
  form(c, [[-8, foot - 8], [w + 8, foot - 8], [w + 8, foot + 22], [-8, foot + 22]], '#efe6d4', sh(0, foot - 16, 0, foot + 6, '#ffffff', 1), sh(w, 0, w * 0.4, 0, '#a99bb8', 0.55));
}
const side = (key, w, draw, h = 740) => art(`counter ${key}`, w, h, draw, 2);
/** The fake from the front: everything is painted on it, the clerk too */
const painted = () => side('painted', COUNTER.w, (c) => {
  const share = 5000 / (5000 + COUNTER.deep); // as small as the real room looks from where we start
  c.save();
  c.beginPath();
  c.rect(20, 134, COUNTER.w - 40, 360);
  c.clip();
  scaled(c, COUNTER.w / 2, 340, share, (q) => {
    q.translate(-COUNTER.w / 2, -340);
    office(q, COUNTER.w);
  });
  form(c, [[0, 134], [560, 134], [530, 160], [30, 160]], '#fff3d4');
  const smaller = 5000 / (5000 + clerkAt.back);
  personF(c, 280, 340 + (400 - clerkAt.foot) * smaller, BODY * smaller, { ...clerkLook, arms: 'down', l: 0.5, r: 0.5, t: 3 });
  c.restore();
  frame(c, COUNTER.w, true);
  c.translate(280, 740 - DISC.y);
  grille(c);
});
const realFront = () => side('front', COUNTER.w, (c) => {
  frame(c, COUNTER.w, true);
  c.translate(280, 740 - DISC.y);
  grille(c);
});
const realSide = () => side('side', COUNTER.deep, (c) => frame(c, COUNTER.deep, false));
const realInside = (w) => side(`inside ${w}`, w, (c) => {
  office(c, w);
  form(c, [[0, 0], [w, 0], [w, 128], [0, 128]], '#5a3a44');
});
/** The real one: a room of glass with a lamp and somebody in it */
function realCounter(ctx, put, t) {
  const { w, h, deep } = COUNTER;
  const [x0, x1] = REAL;
  const [ex, ez] = put.at;
  const sides = [
    [ez > 0, [x0, h, 0], [w, 0, 0], realFront, w],
    [ex > x1, [x1, h, 0], [0, 0, -deep], realSide, deep],
    [ez < -deep, [x1, h, -deep], [-w, 0, 0], realFront, w],
    [ex < x0, [x0, h, -deep], [0, 0, deep], realSide, deep],
  ];
  const down = [0, -h, 0];
  for (const [towards, origin, along, , wide] of sides) if (!towards) flat(ctx, put, origin, along, down, realInside(wide), 12);
  ground(ctx, put, [[x0, 612, 0], [x1, 612, 0], [x1, 612, -deep], [x0, 612, -deep]], '#fff1cd');
  const [x, y, k] = put([(x0 + x1) / 2, clerkAt.foot, -clerkAt.back]);
  personT(ctx, x, y, BODY * k, { ...clerkLook, t, u: 1 - clamp(put.a / (Math.PI / 2)), side: -1, nod: 0.18 * Math.sin(t * 2.1), l: 0.5, r: 0.5 });
  for (const [towards, origin, along, picture] of sides) if (towards) flat(ctx, put, origin, along, down, picture());
}
/** Leaves in a pot. 190 × 400, its foot at the lower edge */
const plant = () => side('plant', 190, (c) => {
  for (const [x, tall, lean, wide] of [[70, 250, -46, 20], [120, 262, 44, 20], [84, 316, -18, 23], [108, 330, 20, 23], [60, 178, -52, 17], [132, 190, 50, 17], [96, 352, 2, 22]]) {
    const top = [x + lean, 300 - tall * 0.86];
    form(c, (q) => blob(q, [[x - wide * 0.4, 300], [mix(x, top[0], 0.4) - wide, mix(300, top[1], 0.45)], [...top, 1], [mix(x, top[0], 0.5) + wide, mix(300, top[1], 0.4)], [x + wide * 0.4, 300]]), '#22645a', sh(top[0] - wide * 2, top[1], x + wide * 0.4, 250, '#a5dcbc', 0.9), sh(x, 320, x, 210, '#0d3436', 0.85));
  }
  form(c, [[44, 286], [148, 286], [136, 400], [56, 400]], '#e4d8c8', sh(38, 0, 100, 0, '#fffaf0', 1), sh(156, 0, 90, 0, '#8d7ea8', 0.8));
  form(c, (q) => q.roundRect(38, 276, 116, 26, 8), '#f1e8d8', sh(32, 0, 90, 0, '#ffffff', 1), sh(160, 0, 100, 0, '#9d8eb4', 0.8));
}, 400);
const BOARD = ['#b98a5b', '#e9c99c', '#7c5334'];
const cardboardBack = () => side('cardboard back', COUNTER.w, (c) => {
  form(c, [[0, 0], [560, 0], [560, 740], [0, 740]], BOARD[0], sh(580, 0, 250, 0, BOARD[1], 0.8), sh(-40, 0, 220, 0, BOARD[2], 0.6));
  c.fillStyle = 'rgba(124,83,52,.2)';
  for (let x = 0; x < 560; x += 14) c.fillRect(x, 0, 3, 740);
  for (const y of [150, 470]) form(c, [[20, y], [540, y - 8], [540, y + 34], [20, y + 42]], '#8a5f3d', sh(0, y - 12, 0, y + 20, '#d9ab78', 0.9));
  for (const [x, y, turn] of [[90, 160, 0.5], [450, 150, -0.4], [280, 480, 0.2]]) {
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    form(c, [[-70, -20], [70, -20], [64, 0], [70, 20], [-70, 20], [-64, 0]], '#e8dcbc', sh(0, -24, 0, 8, '#fffbe9', 0.9));
    c.restore();
  }
});
/** The narrow side of the cardboard: a wave between two sheets. 16 × 740 */
const corrugated = () => side('corrugated', 16, (c) => {
  form(c, [[0, 0], [16, 0], [16, 740], [0, 740]], '#6f4a30');
  c.lineWidth = 2.6;
  c.strokeStyle = '#eccb9b';
  c.beginPath();
  for (let y = 0; y <= 740; y += 2) c.lineTo(8 + 4.8 * Math.sin(y * 0.42), y);
  c.stroke();
  c.fillStyle = '#e2bd8c';
  c.fillRect(0, 0, 3, 740);
  c.fillRect(13, 0, 3, 740);
});
const THICK = 16;
/** How far the fake leans: it always wants to fall over, and he always pushes back */
const leaning = (t) => 0.016 * Math.sin(t * 2.3) + 0.008 * Math.sin(t * 5.1 + 1);
function fake(ctx, put, t) {
  const top = COUNTER.h * leaning(t);
  const down = [0, -COUNTER.h, -top];
  const front = put([(FAKE[0] + FAKE[1]) / 2, 400, 0]);
  const facing = put.at[1] > 0 ? 1 : -1;
  if (facing > 0) flat(ctx, put, [FAKE[0], COUNTER.h, top], [COUNTER.w, 0, 0], down, painted());
  else flat(ctx, put, [FAKE[1], COUNTER.h, top - THICK], [-COUNTER.w, 0, 0], down, cardboardBack());
  if (put.a > 0.05 && front[3] > NEAR) flat(ctx, put, [FAKE[1], COUNTER.h, top], [0, 0, -THICK], down, corrugated(), 1);
}
/** Its plant is cut out of the same cardboard */
function fakePlant(ctx, put) {
  flat(ctx, put, [FAKE[0] - 180, 400, 40], [190, 0, 0], [0, -400, 0], plant(), 6);
  if (put.a > 0.2) flat(ctx, put, [FAKE[0] - 45, 120, 40], [0, 0, -12], [0, -120, 0], corrugated(), 1);
}
/** The slat that props it up, from X, Y, Z to X, Y, Z */
function slat(ctx, put, from, to, wide) {
  const [a, b] = [put(from), put(to)];
  if (Math.min(a[3], b[3]) <= NEAR) return;
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const [nx, ny] = [-(b[1] - a[1]) / long, (b[0] - a[0]) / long];
  const at = ([x, y, k], s) => [x + nx * s * wide * k, y + ny * s * wide * k];
  form(ctx, [at(a, -0.5), at(b, -0.5), at(b, 0.5), at(a, 0.5)], '#a8713f', sh(...at(a, -0.6), ...at(a, 0.5), '#f0c690', 0.9));
}
/** Somebody sits on a bucket of paint and pushes. Seen from the side, he looks to the left */
function crook(ctx, put, t) {
  const [x, y, k, depth] = put([CROOK[0], 0, CROOK[1]]);
  if (depth <= 200) return;
  const look = { look: { ...clerkLook.look, coat: ['#4a2f5c', '#e8c3f0', '#21142f'] }, hair: 'short', hood: 1 };
  const push = 26 * leaning(t) / 0.02;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(-(BODY * k) / 1000, (BODY * k) / 1000); // from here on he looks to the right and one unit is a thousandth of him
  ctx.translate(20, 0);
  form(ctx, [[-120, -262], [64, -262], [48, 0], [-104, 0]], '#c7d0ee', sh(-140, 0, -40, 0, '#ffffff', 0.9), sh(84, 0, -20, 0, '#5b69ae', 0.9));
  form(ctx, (c) => blob(c, [[-124, -272, 1], [68, -272, 1], [66, -214], [40, -196], [26, -232], [2, -178], [-20, -226], [-52, -206], [-66, -238], [-100, -214], [-124, -240]]), '#24327f', sh(-140, 0, -30, 0, '#6d82df', 0.8));
  const body = (draw) => scaled(ctx, 0, 0, 1, (c) => {
    c.translate(62, 214);
    draw(c);
  });
  body((c) => my.armTo(c, look.look, [20, -756], [268, -900 + push * 0.4], { far: true, bend: 1, lit: 0.6 }));
  personS(ctx, 0, 0, 1000, { ...look, t, sit: 1, bow: 0.2, arms: 'none', nod: 0.25, l: 0.35, r: 1, shade: 0.7 });
  body((c) => my.armTo(c, look.look, [-4, -752], [282 + push * 0.3, -800 + push], { bend: 1, turn: -1.35, thumb: 1 }));
  ctx.restore();
}
function you(ctx, put, t, aside = 0) {
  const [x, y, k, depth] = put([YOU[0], 0, YOU[1] + aside]);
  if (depth <= NEAR + 20) return;
  personT(ctx, x, y, BODY * k, { ...WHO.you, t, u: 1 - clamp(put.a / (Math.PI / 2)), back: 1, side: 1, nod: 0.12 * Math.sin(t * 1.7), l: 1, r: 0.35 });
}

// ── the cards ──
/** From edge to edge, through the gaps between the words, so that they can still be read */
const FISSURE = memo('crack in the card', () => jagged([[80, -157], [34, -118], [66, -58], [14, -14], [25, 22], [24, 54], [-9, 72], [-11, 106], [-56, 134], [-40, 159]], 17, 14, 9));
/** The network of points on the new cards */
const lattice = (c) => {
  c.fillStyle = 'rgba(14,120,152,.36)';
  c.beginPath();
  for (let i = -9; i <= 9; i++) {
    for (let k = -9; k <= 9; k++) {
      const [x, y] = [27 * i + 9 * k, 27 * k - 7 * i];
      if (Math.abs(x) > 128 || Math.abs(y) > 156) continue;
      c.moveTo(x + 2.4, y);
      c.arc(x, y, 2.4, 0, 7);
    }
  }
  c.fill();
};
const cardArt = (fresh) => art(`ID card ${fresh}`, CARD.w + 20, CARD.h + 20, (c) => {
  c.translate(CARD.w / 2 + 10, CARD.h / 2 + 10);
  const [w, h] = [CARD.w / 2, CARD.h / 2];
  form(c, (q) => q.roundRect(-w, -h, 2 * w, 2 * h, 24), fresh ? '#e6f4fb' : '#f1e2c0', sh(-w - 20, -h - 20, 40, 60, fresh ? '#ffffff' : '#fffaf0', 1), sh(w + 30, h + 40, -10, 0, fresh ? '#8fc7e0' : '#c9a27c', 0.75));
  if (fresh) lattice(c);
  const ink = fresh ? '#0b3f5a' : '#1c2768';
  form(c, (q) => q.roundRect(-30, -h + 13, 60, 13, 6), fresh ? '#5d8ea8' : '#9a7a6c');
  form(c, [[-52, -70], [0, -112], [52, -70], [52, -62], [-52, -62]], ink);
  for (const x of [-42, -14, 14, 42]) form(c, [[x - 7, -56], [x + 7, -56], [x + 7, -20], [x - 7, -20]], ink);
  form(c, [[-56, -15], [56, -15], [56, -6], [-56, -6]], ink);
  type(c, 'THIS IS', 0, 54, { size: 51, font: 'serif', align: 'center', color: ink });
  type(c, 'YOUR BANK', 0, 104, { size: 51, font: 'serif', align: 'center', color: ink });
  form(c, [[-w + 26, 128], [w - 26, 128], [w - 26, 134], [-w + 26, 134]], fresh ? LINE.base : '#b98a5b');
}, 3);
/** An old card with its crack. u = how far the crack has come, open 0..1 = the halves slip */
function crackedCard(c, u, open, heat) {
  const draw = () => c.drawImage(cardArt(false), -CARD.w / 2 - 10, -CARD.h / 2 - 10, CARD.w + 20, CARD.h + 20);
  if (open <= 0) draw();
  else {
    for (const right of [false, true]) {
      c.save();
      if (right) {
        c.translate(5 * open, 9 * open);
        c.rotate(0.03 * open);
      }
      c.beginPath();
      [[86, -200], ...FISSURE, [-36, 200], [right ? 260 : -260, 200], [right ? 260 : -260, -200]].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
      c.clip();
      draw();
      c.restore();
    }
  }
  if (u > 0) crack(c, FISSURE, { upTo: u, wide: 10 + 4 * open, heat, seed: 5 });
}
/** The same as a picture, for the thousands. size = px it is drawn high: the small ones come from small pictures */
const cardStamp = (fresh, size) => {
  const share = size > 210 ? 1 : size > 80 ? 0.4 : 0.12;
  return art(`stamp ${fresh} ${share}`, (CARD.w + 40) * share, (CARD.h + 40) * share, (c) => {
    c.scale(share, share);
    c.translate(CARD.w / 2 + 20, CARD.h / 2 + 20);
    if (fresh) c.drawImage(cardArt(true), -CARD.w / 2 - 10, -CARD.h / 2 - 10, CARD.w + 20, CARD.h + 20);
    else crackedCard(c, 1, 1, 1);
  }, share === 1 ? 2 : 2.5);
};
const stamp = (ctx, fresh, size) => ctx.drawImage(cardStamp(fresh, size), -CARD.w / 2 - 20, -CARD.h / 2 - 20, CARD.w + 40, CARD.h + 40);
const RIBBON = '#6a4a86';
/** A card on its ribbon. k = px per unit, twist = how far it is turned on the ribbon in radians, swing = radians it hangs askew */
function hanging(ctx, x, y, k, { twist = 0, swing = 0, ribbon = 1 }, draw) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(swing);
  if (ribbon > 0) {
    ctx.save();
    ctx.globalAlpha *= ribbon;
    form(ctx, [[-5 * k, -y - 80], [5 * k, -y - 80], [6 * k, (-CARD.h / 2 + 20) * k], [-6 * k, (-CARD.h / 2 + 20) * k]], RIBBON, sh(-9 * k, 0, 3 * k, 0, '#e0b4c0', 0.7));
    ctx.restore();
  }
  ctx.scale(k * Math.cos(twist), k);
  draw(ctx);
  ctx.restore();
}
/** Row i and column j of the field, 0, 0 = the first card. Behind it to the horizon, one row in front of it */
const GAP = [420, 420];
const FIELD = memo('field of cards', () => {
  const random = prng(23);
  const all = [];
  for (let i = 64; i >= -1; i--) {
    const many = Math.min(46, Math.ceil(((1230 + 280 + GAP[0] * i) * 0.68) / GAP[1]) + 1);
    const odd = i % 2 ? 0.5 : 0;
    const row = Array.from({ length: 2 * many + 1 }, (_, n) => ({ i, j: n - many, odd, late: random(), lean: random() - 0.5 }));
    all.push(...row.sort((one, two) => Math.abs(two.j + odd) - Math.abs(one.j + odd))); // the middle one last: the others come out from behind it
  }
  return all;
});
function field(ctx, put, t, m) {
  const [, front] = put([CARD.at[0] + GAP[0], CARD.at[1], 0]);
  for (const { i, j, odd, late, lean } of FIELD) {
    const first = i === 0 && j === 0;
    const from = m.more + 0.02 * Math.min(30, Math.abs(j)) + (i < 0 ? 0.5 : 0.55 * (1 - 1 / (1 + 0.09 * i)));
    const out = first ? 1 : q4(lin(from, from + 0.62, t));
    if (out <= 0) continue;
    const target = [CARD.at[0] - GAP[0] * i, CARD.at[1], CARD.at[2] + GAP[1] * (j + odd)];
    const born = i < 0 ? [target[0], CARD.at[1] - 900, target[2]] : [mix(CARD.at[0], target[0], 0.2), CARD.at[1], CARD.at[2]];
    const [x, y, k, depth] = put(target.map((v, n) => mix(born[n], v, out)));
    if (depth <= 260 || x < -200 * k || x > W + 200 * k) continue;
    const size = CARD.h * k;
    const wave = m.swap + (m.horizon - m.swap) * clamp((front - y) / (front - put.horizon)) + 0.09 * late + 0.012 * Math.min(12, Math.abs(j));
    const since = t - wave;
    const swing = 0.018 * lean + 0.012 * Math.sin(t * 1.5 + 9 * late);
    const ribbon = i <= 7 ? [0.95, 1, 0.8, 0.6, 0.45, 0.32, 0.22, 0.14, 0.07][i + 1] * out : 0;
    if (i < 2 && since > 0) { // in front the old one falls and the new one comes down the ribbon and clicks in. Further back they only turn over: many falling cards made the picture flash
      if (since < 0.75) {
        ctx.save();
        ctx.translate(x + 90 * lean * since * k, y + 1500 * since * since * k);
        ctx.rotate(swing + 2.4 * lean * since * (1 + since));
        ctx.scale(k, k);
        stamp(ctx, false, size);
        ctx.restore();
      }
      const come = c3o(lin(0.05, 0.27, since));
      const jolt = 0.05 * ring(since - 0.24, 3, 7) * (lean > 0 ? 1 : -1);
      hanging(ctx, x, y - (y + 300) * (1 - come) + 7 * k * ring(since - 0.24, 5, 9), k, { swing: swing + jolt, ribbon }, (c) => {
        stamp(c, true, size);
        const flash = since > 0.22 ? Math.exp(-(since - 0.22) * 6) : 0;
        if (flash > 0.03) form(c, (q) => q.roundRect(-CARD.w / 2, -CARD.h / 2, CARD.w, CARD.h, 24), `rgba(222,250,255,${0.3 * flash})`);
      });
    } else {
      const flip = Math.abs(Math.cos(Math.PI * lin(0, 0.24, since)));
      hanging(ctx, x, y, k, { swing, ribbon, twist: since > 0 && since < 0.24 ? Math.acos(Math.max(0.04, flip)) : 0 }, (c) => stamp(c, since > 0.12, size));
    }
  }
}

// ── your phone ──
const PHONE = { x: 930, y: 448, size: 1050 };
const bobbing = (t) => 5 * Math.sin(t * 1.4);
/** Where its screen stands in the picture after the last press, x, y = the middle: there the light turns into the next picture */
export const screenAt = (t) => ({ x: PHONE.x, y: PHONE.y + bobbing(t), w: (SCREEN.w * PHONE.size) / 1000, h: (SCREEN.h * PHONE.size) / 1000, corner: (SCREEN.r * PHONE.size) / 1000 });
const [LATER, INSTALL] = [[106, 256], [70, 118]];
/** The thumb: it waits over LATER, as every evening, and then goes to INSTALL */
function thumbAt(t, m) {
  const over = s2(lin(m.let - 0.34, m.press - 0.1, t));
  const high = kf(t, [[m.phone, 78], [m.question + 0.28, 78], [m.question + 0.56, 12, s2], [m.question + 0.68, 12], [m.question + 0.98, 72, s2], [m.press - 0.12, 78, s2], [m.press, 0, c3i], [m.press + 0.16, 0], [m.press + 0.42, 70, s2]]);
  const restless = 7 * Math.sin(t * 3.1) * (1 - over);
  return [mix(LATER[0], INSTALL[0], over) + restless, mix(LATER[1], INSTALL[1], over) + 0.5 * restless, high];
}
function night(ctx, t, m) {
  const come = q4(lin(m.phone, m.phone + 0.72, t));
  if (come <= 0) return;
  const awake = s2(lin(m.asks, m.asks + 0.16, t));
  const install = lin(m.press - 0.03, m.press + 0.03, t) * (1 - 0.6 * lin(m.press + 0.2, m.press + 0.4, t));
  const done = s2(lin(m.press + 0.08, m.press + 0.72, t));
  const ask = [0, 0.12, 0.3, 0.42].map((late) => lin(m.question + late, m.question + late + 0.26, t));
  const [x, y] = [PHONE.x, PHONE.y + 1150 * (1 - come) + bobbing(t)];
  halo(ctx, x, y - 20, 860, '#bcd0ff', (0.16 + 0.66 * awake + 0.2 * done) * come, { grain: 0.5 });
  inHand(ctx, x, y, PHONE.size, {
    look: WHO.you.look, t, thumb: thumbAt(t, m), l: 0.75, r: 0.5, top: 0.2, shade: 0.8, roll: 5 * (1 - come),
    show: (c) => {
      update(c, { install, done, ask });
      if (awake >= 1) return;
      c.save();
      c.globalAlpha *= 1 - awake;
      form(c, [[-200, -400], [200, -400], [200, 400], [-200, 400]], '#0d1340', sh(-220, -420, 60, 60, '#2f3f92', 0.7));
      type(c, '11:47', -72, -150, { size: 92, font: 'serif', color: '#aebcf4' });
      c.restore();
    },
  });
}
/** The field out of focus, as soon as the phone is in front of it */
const farAway = (m) => soft('cards at night', W, H, (c) => byDay(c, m.phone + 0.62, m), 7, 3);
/** Hall or field as they are at time t, in full light */
function byDay(ctx, t, m) {
  const put = cameraAt(t, m);
  const more = lin(m.more - 0.1, m.rise + 1.2, t);
  const wallX = mix(FAR_WALL, -30000, c3i(more));
  hall(ctx, put, wallX, 1 - s2(lin(m.more - 0.1, m.more + 0.55, t)));
  const multiplied = t > m.more - 0.02;
  // the set is pulled out of the picture to the right while the cards spread, and you step aside for the camera
  const gone = 2600 * c3i(lin(m.more - 0.1, m.more + 0.75, t));
  const { a } = put;
  const pulled = Object.assign(([X, Y, Z]) => put([X, Y, Z - gone]), put);
  if (gone < 2600) {
    shadows(ctx, pulled, a);
    theSet(ctx, pulled, t, m, a, multiplied, multiplied ? (X) => X < CARD.at[0] : () => true);
  }
  if (!multiplied) return;
  field(ctx, put, t, m);
  if (gone < 2600) theSet(ctx, pulled, t, m, a, true, (X) => X >= CARD.at[0]);
}
/** The two counters and everybody who stands around them. bare = without the card, only = which things, by their X */
function theSet(ctx, put, t, m, a, bare, only) {
  const things = [
    [REAL[1], -200, () => realCounter(ctx, put, t)],
    [REAL[0] - 75, 40, () => {
      const [x, y, k] = put([REAL[0] - 75, 0, 40]);
      ctx.drawImage(plant(), x - 95 * k, y - 400 * k, 190 * k, 400 * k);
    }],
    [470, -300, () => {
      if (a > 0.3) slat(ctx, put, [400, 530, -THICK], [400, 0, -372], 30);
      if (a > 0.3) crook(ctx, put, t);
    }],
    [470, 0, () => fake(ctx, put, t)],
    [FAKE[0] - 85, 40, () => fakePlant(ctx, put)],
    [...YOU, () => you(ctx, put, t, 620 * s2(lin(m.fly, m.close, t)))],
    [CARD.at[0], CARD.at[2], () => {
      if (bare) return;
      const [x, y, k] = put(CARD.at);
      const lag = a - cameraAt(t - 0.16, m).a;
      const heat = c3o(lin(m.crack, m.crack + 0.2, t));
      hanging(ctx, x, y, k, { twist: 1.1 * lag + 0.12 * Math.sin(t * 1.3), swing: 0.012 * Math.sin(t * 1.9) + 0.05 * ring(t - m.crack, 2.2, 4) }, (c) => crackedCard(c, s2(lin(m.crack, m.crack + 0.4, t)), c3o(lin(m.crack + 0.3, m.crack + 0.6, t)), heat));
      halo(ctx, x, y, 210 * k, GOLD.light, 0.32 * lin(m.crack + 0.1, m.crack + 0.5, t), { grain: 0.4 });
    }],
  ];
  things.filter(([X]) => only(X)).map(([X, Z, draw]) => ({ depth: put([X, 0, Z])[3], draw })).sort((one, two) => two.depth - one.depth).forEach(({ depth, draw }) => depth > NEAR && draw());
}
function shadows(ctx, put, a) {
  shadow(ctx, put, REAL[1], -COUNTER.deep / 2, COUNTER.deep / 2, 330);
  shadow(ctx, put, REAL[0] - 70, 40, 60, 330, 0.36);
  shadow(ctx, put, FAKE[1], -THICK / 2, THICK / 2 + 3, 420);
  shadow(ctx, put, YOU[0], YOU[1], 38, 470);
  if (a > 0.3) shadow(ctx, put, CROOK[0], CROOK[1] + 16, 52, 300, 0.36);
}
export function sceneBadge(ctx, t, s) {
  const m = when(s);
  const dark = s2(lin(m.night, m.night + 0.95, t));
  const blurred = s2(lin(m.phone + 0.15, m.phone + 0.62, t));
  if (blurred < 1) byDay(ctx, t, m);
  if (blurred > 0) {
    ctx.save();
    ctx.globalAlpha *= blurred;
    ctx.drawImage(farAway(m), 0, 0, W, H);
    ctx.restore();
  }
  const dusk = 0.75 * s2(lin(m.fly - 0.1, m.rise + 0.3, t)); // the lights in the hall go down as the cards multiply: white cards on dark marble flashed
  if (dark > 0 || dusk > 0) {
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = mixHex(mixHex('#ffffff', '#7468ae', dusk), '#4d54a8', dark);
    ctx.fillRect(-50, -50, W + 100, H + 100);
    ctx.restore();
  }
  night(ctx, t, m);
}

/** 3.27 → 3.28: the lock falls away, two of its wheels stay in the air and become the round windows of the two counters */
export const wheelsToWindows = (next) => ({
  k: 'fn',
  lead: 0.62,
  dur: 0.82,
  fn(ctx, u, before, after, t, s) {
    after(ctx);
    lockWithout(ctx, t, s, 2600 * c3i(u));
    const put = cameraAt(t, when(next));
    const six = 1 - lin(0.3, 0.75, u);
    wheelsThatStay(t, s).forEach(({ i, x, y, size, angle }, n) => {
      const [goalX, goalY, k] = put([[REAL, FAKE][n][0] + COUNTER.w / 2, DISC.y, 0]);
      const go = s2(lin(0.06, 1, u));
      const goalSize = (DISC.r * k) / [390, 286][n];
      const now = size * (goalSize / size) ** go * (1 + 0.05 * Math.sin(Math.PI * Math.min(1, u * 3)));
      const [px, py] = [mix(x, goalX, go), mix(y, goalY, go) - 70 * Math.sin(Math.PI * go)];
      ctx.save();
      ctx.globalAlpha *= 1 - lin(0.88, 1, u); // its teeth stick out behind the grille until the very end
      wheel(ctx, i, px, py, now, angle + (n ? -1 : 1) * 2.4 * go);
      if (!n) scaled(ctx, px, py, now, (c) => sixOnWheel(c, t, 1, Math.round(8 * six) / 8));
      ctx.restore();
      const cover = s2(lin(0.62, 0.9, u));
      if (cover > 0) scaled(ctx, px, py, 1, (c) => grille(c, mix(0, DISC.r * k, cover)));
    });
    if (u >= 0.12) return;
    ctx.save(); // at first the two wheels still lie between the others
    ctx.globalAlpha *= 1 - lin(0, 0.12, u);
    before(ctx);
    ctx.restore();
  },
});
export const badgeShots = (out) => [{ id: '3.28', draw: sceneBadge, out }];
