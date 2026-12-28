// 6.10 to 6.15: a sock as slow as a snail, the arena of the Humanoid Olympics where one sock is turned inside out, ten of yours beside it, the curtain, and Monday morning.
import { art, at, clamp, even, form, H, halo, kf, limb, lin, mix, mixHex, orb, osc, prng, q4, rgba, ring, s2, scaled, sh, spline, type, W } from '../../../../bausatz/index.mjs';
import { capsule, CAST, elbow, handT, matter, oval, part, plank, put, robotS, SHELL, towards, YOURS } from './signs.mjs';
import { around, INKED, nameTag, shade, SKY, sock, STEEL, wall, withLegs, WOODS, WOOL } from './s6.mjs';
import { fit } from './s4.mjs';
import { flight } from './s6-fly.mjs';

// ── 6.10: the snail ──
const LAMP10 = [1700, -260];
const SNAIL = even([[-66, 0, 1], [-62, -10], [-34, -17], [16, -18], [42, -26], [56, -42], [72, -46], [84, -36], [82, -20], [66, -4], [48, 0, 1]], 100, 0.55);
/** The rolled-up sock on its way. x, y = under its middle, w = 150 units of length in px */
function snail(ctx, x, y, w, t) {
  const size = w / 150;
  const near = [(LAMP10[0] - x) / size, (LAMP10[1] - y) / size];
  const pull = Math.sin(t * 5.2);
  scaled(ctx, x, y, size, (c) => {
    shade(c, oval([-16, 2], 78, 7), 0.45);
    const body = SNAIL.map(([px, py]) => [px * (1 + 0.045 * pull * Math.sign(px)), py * (1 - 0.06 * pull)]);
    for (const side of [0, 1]) { // two loose threads with a button on top
      const tip = [92 + 9 * side + 3 * pull, -78 + 9 * side + 2 * osc(t, 1.4, side)];
      part(c, limb(spline([[70 + 6 * side, -42], [80 + 7 * side, -60], tip], 12), [2, 1.5, 1.4]), WOOL, near);
      part(c, oval(tip, 4.6), matter('#f3efe2', '#ffffff', '#a49fc4', '#ffffff'), near, { edge: 0.1 });
    }
    part(c, body, WOOL, near, { edge: 0.05 });
    form(c, body, null, (q) => {
      form(q, oval([78, -32], 17, 24, 0.5), '#f3efe2', sh(70, 0, 84, -36, '#a49fc4', 0.7));
      for (const px of [-52, -40]) form(q, plank(px, -30, 5, 40), '#f3efe2', sh(0, 0, 0, -14, '#a49fc4', 0.8));
    });
    const middle = [-14 - 2 * pull, -48];
    for (const [r, material] of [[42, WOOL], [35.5, matter('#f3efe2', '#ffffff', '#a49fc4', '#ffffff')], [30, WOOL], [22, matter('#f3efe2', '#ffffff', '#a49fc4', '#ffffff')], [17, WOOL], [8, matter('#f3efe2', '#ffffff', '#a49fc4', '#ffffff')]]) part(c, oval([middle[0] + (42 - r) * 0.16, middle[1] + (42 - r) * 0.1], r, r * 0.97), material, near, { edge: 0.05, wrap: 0.5 });
    form(c, limb(spline([[-54, -34], [-40, -14], [-14, -7], [14, -14], [26, -34]], 18), [0.6, 1.6, 0.6]), WOOL.dark);
  });
}
const TABLE_TOP = 400;
const creep = (t, s) => kf(t, [[s.a - 0.5, 700], [s.w('speed') + 0.05, 1385], [s.b, 1452]]);
/** Behind the table: the shelf of the shop we come from, where the returned robots lie, and the window through which the light falls */
const shopBehind = () => art('the shop behind the snail', W + 40, TABLE_TOP + 20, (c) => {
  for (let row = 0; row < 2; row++) {
    const y = -30 + row * 206;
    part(c, plank(-20, y, 1270, 196, 4), matter('#9a90cc', '#cbbfe4', '#7a70b8', '#efe5f4'), LAMP10, { edge: 0.01, wrap: 0.4 });
    form(c, plank(-20, y, 1270, 60), null, sh(0, y, 0, y + 60, '#6f66ae', 0.5));
    for (let i = 0; i < 3; i++) if (row !== 1 || i !== 1) scaled(c, 210 + i * 430 + row * 40, y + 142, 1, (q) => robotS(q, 0, 190, 372, { who: SHELL.hall, lamp: [900, -300], eye: 0, mind: 0 }), Math.PI / 2);
    part(c, plank(-20, y + 186, 1290, 20, 3), WOODS.white, LAMP10, { edge: 0.08 });
  }
  part(c, plank(1254, -20, 26, TABLE_TOP + 40), WOODS.white, LAMP10, { edge: 0.08 });
  part(c, plank(1356, -40, 460, 380, 8), WOODS.white, LAMP10, { edge: 0.03 });
  form(c, plank(1382, -40, 408, 354), '#b4c8f6', sh(0, 320, 0, 60, '#fff3da', 0.95));
  for (const [x, w, h] of [[1382, 120, 92], [1500, 150, 58], [1660, 130, 112]]) { form(c, plank(x, 314 - h, w, h), '#c3b6de'); form(c, [[x - 8, 314 - h], [x + w / 2, 270 - h], [x + w + 8, 314 - h]], '#a79fd6'); }
  for (const line of [plank(1580, -40, 12, 354), plank(1382, 132, 408, 12)]) form(c, line, '#efe6f0');
  form(c, plank(0, 0, W + 40, TABLE_TOP + 20), rgba('#d9cdea', 0.34)); // far away, so there is air in front of it
});
function slow(ctx, t, s) {
  wall(ctx, 'over the table of the snail', (x, y) => 0.24 + 0.72 * around(1600, 120, 1000, 0.7)(x, y));
  ctx.drawImage(shopBehind(), -20, 0);
  part(ctx, plank(-140, TABLE_TOP, W + 280, H - TABLE_TOP + 160), WOODS.pale, [1700, -500], { edge: 0.006, wrap: 0.75, dark: 0.4 });
  const random = prng(610);
  for (let i = 0; i < 9; i++) {
    const y = TABLE_TOP + 24 + 700 * (i / 9) ** 1.5;
    form(ctx, limb(spline([[-140, y], [500 + 300 * random(), y + 12 * random()], [1300, y - 8 * random()], [2060, y + 6]], 20), [1, 1.6 + i * 0.5, 1]), rgba('#a5785e', 0.32));
  }
  form(ctx, [[1320, TABLE_TOP], [1760, TABLE_TOP], [1180, 1200], [380, 1200]], null, sh(1500, 400, 760, 1100, '#fffbe8', 0.55));
  const x = creep(t, s);
  // the wet trail writes
  const words = '2 · SPEED';
  const size = fit(ctx, words, 1050);
  const [left, foot] = [120, 800];
  ctx.save();
  ctx.beginPath();
  ctx.rect(-10, 0, x - 60, H);
  ctx.clip();
  form(ctx, limb(spline([[-100, foot + 32], [300, foot + 24], [800, foot + 36], [1200, foot + 26], [1600, foot + 30]], 40), [20, 25, 17, 24, 20], 90), rgba('#e4f0ff', 0.85), sh(0, foot + 52, 0, foot + 20, '#86a2e6', 0.7));
  type(ctx, words, left - 6, foot + 10, { size, color: '#8d7bbd' });
  type(ctx, words, left, foot, { size, color: '#dcebff' });
  type(ctx, words, left + 3, foot - 5, { size, color: '#ffffff', a: 0.75 });
  ctx.restore();
  // it glitters where the light runs over it
  for (let i = 0; i < 7; i++) {
    const [gx, gy] = [left + 60 + i * 158, foot - 60 - 90 * ((i * 0.37) % 1)];
    const glow = Math.max(0, Math.sin(t * 3 + i * 2.1)) * lin(gx + 90, gx + 190, x);
    if (glow > 0) orb(gx, gy, 26, '#ffffff', glow, 1)(ctx);
  }
  snail(ctx, x + 40, foot + 46, 560, t);
}
const counterToTable = {
  k: 'fn', lead: 0.42, dur: 0.95,
  fn(ctx, u, before, after) {
    flight(ctx, u, before, after, {
      a: [1500, 655, 260], b: [960, 745, 1120], m: [960, 745, 1130], edge: (r) => plank(-r, -r * 0.31, 2 * r, r * 0.62),
      carrier(c, [x, y, r], v) {
        const there = clamp(v / 0.12) * (1 - lin(0.5, 0.66, v));
        if (there <= 0) return;
        c.save();
        c.globalAlpha *= there;
        const tall = mix(0.058, 0.31, s2(lin(0.05, 0.5, v))) * r;
        part(c, plank(x - r, y - tall, 2 * r, 2 * tall, 4), WOODS.pale, [x + 700, y - 1100], { edge: 0.01, wrap: 0.7, dark: 0.4 });
        c.restore();
      },
    });
  },
};

// ── 6.11 and 6.12: the arena ──
const RING = [960, 770]; // the table in the middle
const SPOT = [960, -500];
const TIERS = Array.from({ length: 8 }, (_, i) => ({ y: 366 + i * 62 + i * i * 4, size: 30 + i * 5, light: 1 - i / 9 }));
/** One row of people from behind or from the front, only as shapes: `up` = with their arms in the air */
const tier = (i, up) => art(`row ${i} of the arena ${up}`, 2280, 200, (c) => {
  const { size, light } = TIERS[i];
  const random = prng(620 + i);
  const cloth = mixHex('#14164a', '#3f4496', light);
  const rim = mixHex('#4a4fa8', '#b9b6ee', light);
  for (let x = -20; x < 2300; x += size * (2.1 + 0.5 * random())) {
    const [y, r] = [84 + 9 * random(), size * (0.48 + 0.06 * random())];
    const colour = mixHex(cloth, '#0d0f38', 0.5 * random());
    if (up && random() < 0.8) for (const side of [-1, 1]) form(c, capsule([x + side * r * 1.3, y + r * 2], [x + side * r * (1.5 + random()), y - r * (1.6 + 1.2 * random())], r * 0.36, r * 0.26), colour);
    form(c, [[x - r * 1.9, 210], [x - r * 1.7, y + r * 1.6], [x - r * 0.7, y + r], [x + r * 0.7, y + r], [x + r * 1.7, y + r * 1.6], [x + r * 1.9, 210]], colour, sh(x, y + r * 0.7, x, y + r * 2.4, rim, 0.5));
    form(c, oval([x, y], r, r * 1.14, 0, 24), colour, sh(x, y - r * 1.2, x, y, rim, 0.75));
  }
});
function crowd(ctx, t, jump) {
  TIERS.forEach(({ y, size }, i) => {
    form(ctx, spline([[-160, y - 40], [960, y + 66], [2080, y - 40]], 24).concat([[2080, 1240], [-160, 1240]]), mixHex('#0d0f3a', '#262b74', 0.9 - i / 9));
    const pieces = 20;
    for (let k = 0; k < pieces; k++) {
      const x = -180 + (k * 2280) / pieces;
      const middle = (x + 57 - 960) / 1120;
      const hop = jump > 0 ? jump * Math.abs(Math.sin(t * 7.5 + k * 1.7 + i * 0.9)) * size * 1.5 : 0;
      const wide = 2280 / pieces;
      ctx.drawImage(tier(i, jump > 0.02), k * wide, 0, wide, 200, x, y + 66 - 106 * middle * middle - 110 - hop, wide + 0.6, 200);
    }
  });
}
/** A jaw of two fingers. x, y = the middle between the finger tips, angle = where it points, open in px */
function gripper(ctx, [x, y], angle, size, open, lamp) {
  scaled(ctx, x, y, size, (c) => {
    const near = put([[lamp[0] - x, lamp[1] - y]], [0, 0], -angle, 1 / size)[0];
    part(c, plank(-128, -34, 50, 68, 10), INKED, near, { edge: 0.08 });
    part(c, plank(-88, -46, 22, 92, 6), STEEL, near, { edge: 0.1 });
    for (const side of [-1, 1]) {
      const gap = side * (10 + open);
      part(c, even([[-70, gap - side * 3], [-6, gap - side * 5], [8, gap, 1], [2, gap + side * 16], [-52, gap + side * 22], [-72, gap + side * 16]], 40), STEEL, near, { edge: 0.14 });
      form(c, plank(-30, gap - (side > 0 ? 4 : 0), 34, 4, 1.5), '#2f3274');
    }
  }, angle);
}
function armOf(ctx, shoulder, tip, angle, size, open, bend) {
  const wrist = towards(tip, angle, -122 * size);
  const joint = elbow(shoulder, wrist, 230, 220, bend);
  for (const [a, b, ra, rb] of [[shoulder, joint, 36, 29], [joint, wrist, 28, 22]]) part(ctx, capsule(a, b, ra, rb), STEEL, SPOT, { edge: 0.08 });
  for (const [spot, r] of [[shoulder, 44], [joint, 34], [wrist, 26]]) {
    part(ctx, oval(spot, r), INKED, SPOT, { edge: 0.08 });
    part(ctx, oval(spot, r * 0.5), STEEL, SPOT, { edge: 0.1 });
  }
  gripper(ctx, tip, angle, size, open, SPOT);
}
const TURN = { a: 0.05, b: 0.2 }; // seconds after „turned“ and after „out“
const turnedOver = (t, s) => s2(lin(s.w('turned') - TURN.a, s.w('out') + TURN.b, t));
const pushIn = (t, s) => q4(lin(s.w('just') - 0.35, s.w('cameras') + 0.45, t)) * (1 - q4(lin(s.r('6.12') - 0.2, s.r('6.12') + 0.42, t)));
const SOCK11 = { x: 960, y: 716, w: 440 };
/** How the arena is seen: scale and the shift of the picture */
const arenaView = (t, s) => {
  const near = pushIn(t, s);
  const zoom = Math.exp(mix(0, Math.log(1.72), near)) * (1 + 0.03 * lin(s.a, s.b, t));
  return { zoom, x: 960 - 960 * zoom, y: mix(540, 628, near) - mix(540, 640, near) * zoom };
};
function arena(ctx, t, s, { plain = false } = {}) {
  const jump = lin(s.w('Remarkable') - 0.05, s.w('Remarkable') + 0.16, t);
  const inside = turnedOver(t, s);
  const { zoom, x, y } = arenaView(t, s);
  const lights = lin(s.a - 0.1, s.a + 0.5, t);
  form(ctx, plank(-10, -10, W + 20, H + 20), '#15184f', sh(0, 0, 0, 420, '#2f3488', 0.9));
  scaled(ctx, x, y, zoom, (c) => {
    crowd(c, t, jump);
    // the light falls on the only thing that counts
    const wide = 560;
    const glare = rgba('#fff3d0', 0.17 * lights);
    form(c, [[900, -300], [1020, -300], [RING[0] + wide, RING[1] + 60], [RING[0] - wide, RING[1] + 60]], null, sh(0, RING[1], 0, -260, '#fff6dc', 0.42 * lights), sh(960 - wide, 0, 960, 0, glare, 0));
    form(c, oval([RING[0], RING[1] + 164], 760, 150), '#2c3180', sh(0, 800, 0, 1090, '#6b64b4', 0.7));
    form(c, oval([RING[0], RING[1] + 150], 600, 112), rgba('#fff0cf', 0.3 * lights), orb(960, 900, 560, '#fff6dc', 0.55 * lights));
    if (!plain) banner(c, t, s);
    // the table
    const [tx, ty] = RING;
    const cloth = matter('#e6dcec', '#fffdf4', '#7d74b8', '#ffffff');
    part(c, [...spline([[tx - 520, ty], [tx - 500, ty + 130], [tx - 470, ty + 236]], 10), ...spline([[tx - 470, ty + 236], [tx - 240, ty + 262], [tx, ty + 270], [tx + 240, ty + 262], [tx + 470, ty + 236]], 20), ...spline([[tx + 470, ty + 236], [tx + 500, ty + 130], [tx + 520, ty]], 10)], cloth, SPOT, { edge: 0.02, wrap: 0.25, dark: 0.85 });
    for (const fold of [-410, -270, -120, 60, 220, 370]) form(c, [[tx + fold, ty + 90], [tx + fold + 26, ty + 256], [tx + fold - 34, ty + 254]], rgba('#6b62ac', 0.4));
    robotOfTheGames(c, t, s, inside);
    form(c, oval([tx, ty - 6], 524, 118), '#cfc3e2');
    form(c, oval([tx, ty - 14], 520, 114), '#f3ebee', orb(tx, ty - 20, 520, '#fffdf2', 0.95 * lights));
    const gold = inside * (0.6 + 0.4 * jump);
    if (gold > 0) halo(c, SOCK11.x, SOCK11.y, 420, '#ffd884', 0.75 * gold, { flat: 0.6 });
    if (jump > 0) for (let i = 0; i < 26; i++) { // golden specks
      const turn = i * 2.4;
      const go = s2(lin(s.w('Remarkable') + 0.02 * (i % 5), s.w('Remarkable') + 1.3, t));
      const spot = [SOCK11.x + Math.cos(turn) * (180 + 26 * i) * go, SOCK11.y - 60 - (260 + 60 * Math.sin(i * 1.3)) * go + 320 * go * go];
      form(c, put(plank(-7, -4, 14, 8, 2), spot, t * 6 + i), rgba(i % 3 ? '#ffd884' : '#fff6dc', 1 - go));
    }
    sock(c, SOCK11.x, SOCK11.y - 26 * jump * Math.abs(Math.sin(t * 6)), SOCK11.w, { inside, lamp: SPOT, shadow: 0.4, squash: 0.25 * Math.sin(Math.PI * inside) });
    grippers(c, t, s, inside);
  });
  const shown = s2(lin(s.w('nicknamed') + 0.15, s.w('nicknamed') + 0.5, t)) * (1 - s2(lin(s.w('just') - 0.5, s.w('just') - 0.2, t)));
  nameTag(ctx, 108, 400, 'Benjie Holson', ['CREATOR OF THE', '“HUMANOID OLYMPICS”,', 'GENERAL ROBOTS · 2026'], shown, { size: 78, color: '#fff3df', bar: '#ffc35a' });
}
function banner(c, t, s) {
  const down = s2(lin(s.w('Humanoid') - 0.5, s.w('Humanoid') + 0.02, t));
  if (down <= 0) return;
  const y = mix(-330, 0, down) + 5 * osc(t, 0.4, 1);
  for (const x of [330, 1590]) form(c, plank(x, -340 + y, 5, 420), '#8f97dc');
  const cloth = [[300, 74], [1620, 74], [1604, 250], [960, 278], [316, 250]].map(([x, yy]) => [x, yy + y]);
  part(c, even(cloth.map(([x, yy]) => [x, yy, 1]), 160, 0.5), matter('#5a5fb8', '#d6d2f8', '#2a2f7c', '#fff3df'), [960, 1200], { edge: 0.03, wrap: 0.5 });
  type(c, 'HUMANOID OLYMPICS', 960, 210 + y, { size: fit(c, 'HUMANOID OLYMPICS', 1180), align: 'center', color: '#fff6e2' });
}
function robotOfTheGames(c, t, s, inside) {
  // a post with two arms and round cameras, nothing else
  part(c, plank(900, 520, 120, 330, 26), INKED, SPOT, { edge: 0.06 });
  part(c, plank(800, 508, 320, 66, 30), STEEL, SPOT, { edge: 0.08 });
  part(c, capsule([960, 520], [960, 350], 24), INKED, SPOT);
  const look = 0.05 * osc(t, 0.7, 2) + 0.1 * (inside - 0.5);
  const seen = Math.max(0, 1 - Math.abs(t - s.w('cameras') - 0.15) / 0.4);
  for (const side of [-1, 1]) {
    const [cx, cy] = [960 + side * 62 + 40 * look, 336];
    part(c, oval([cx, cy], 58), INKED, SPOT, { edge: 0.08 });
    part(c, oval([cx, cy], 44), STEEL, SPOT, { edge: 0.08 });
    form(c, oval([cx, cy + 3], 34), '#070a26', orb(cx + 20 * look, cy + 8, 22, '#8fe6ff', 0.9), orb(cx + 20 * look, cy + 8, 9, '#ffffff', 0.9));
    if (seen > 0) {
      c.save();
      c.strokeStyle = rgba('#8fe6ff', seen);
      c.lineWidth = 6;
      c.beginPath();
      c.arc(cx, cy, 58 + 46 * (1 - seen), 0, 2 * Math.PI);
      c.stroke();
      c.restore();
    }
  }
}
function grippers(c, t, s, inside) {
  const [x, y, w] = [SOCK11.x, SOCK11.y, SOCK11.w];
  const come = s2(lin(s.w('robot') - 0.2, s.w('two-finger') - 0.1, t));
  const leave = s2(lin(s.w('out') + 0.35, s.w('Remarkable') + 0.2, t));
  // they snap twice when they are named, then they hold
  const snap = [s.w('two-finger') + 0.12, s.w('grippers') + 0.02].reduce((sum, start) => sum + Math.max(0, 1 - Math.abs(t - start) / 0.17), 0);
  const holds = s2(lin(s.w('turned') - 0.35, s.w('turned') - 0.1, t)) * (1 - leave);
  const open = 24 * (1 - clamp(snap)) * (1 - holds) + 2;
  const edge = x + (mix(46, -53, inside) * w) / 100;
  const work = 1 - Math.abs(2 * ((inside * 3) % 1) - 1);
  const right = [mix(mix(1290, x + 0.5 * w + 26, holds * come), edge + 26, clamp(inside * 20)) + 150 * leave, y - 40 + 36 * holds - 34 * work * holds * clamp(inside * 20) - 120 * leave];
  const left = [mix(630, x - 0.53 * w - 4, holds) - 150 * leave, y - 40 + 34 * holds - 120 * leave];
  armOf(c, [1110, 546], [mix(1250, right[0], come), mix(560, right[1], come)], mix(1.7, 2.6, holds), 0.92, open, -1);
  armOf(c, [810, 546], [mix(560, left[0], come), mix(700, left[1], come)], mix(1.2, 0.54, holds), 0.92, open, -1);
}
/** The light in the room goes out while we step back */
const tableToArena = {
  k: 'fn', lead: 0.45, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    const spot = [creep(t, s) + 40, 790, 270];
    flight(ctx, u, (c) => { before(c); form(c, plank(-200, -200, W + 400, H + 400), rgba('#12143f', 0.86 * s2(lin(0, 0.5, q4(u))))); }, after, {
      a: spot, b: [SOCK11.x, SOCK11.y, 230], m: [960, 640, 560],
    });
  },
};

// ── 6.13: four, then ten of yours ──
const ONE = [470, 402];
const LAMP13 = [960, -700];
const PLACES = [[1192, 292], [1452, 276], [1200, 474], [1466, 462], [1716, 290], [1212, 660], [1478, 650], [1730, 474], [1246, 850], [1740, 660]];
/** A cloth on the table for one of the two, with a sewn rim */
function mat(c, x, y, w, h, light) {
  shade(c, plank(x + 8, y + 16, w, h, 26), 0.42);
  part(c, plank(x, y, w, h, 24), light, LAMP13, { edge: 0.006, wrap: 0.75, dark: 0.35 });
  c.save();
  c.strokeStyle = light.lit;
  c.lineWidth = 5;
  c.setLineDash([20, 13]);
  c.beginPath();
  c.roundRect(x + 20, y + 20, w - 40, h - 40, 14);
  c.stroke();
  c.restore();
}
/** A laundry basket from above, with what still lies in it. x, y = its middle, r = its radius */
function basket(c, x, y, r, many) {
  shade(c, oval([x + 10, y + 22], r * 1.08), 0.45);
  part(c, oval([x, y], r), WOODS.oak, LAMP13, { edge: 0.05 });
  form(c, oval([x, y], r * 0.84), '#5b3a52', sh(x, y - r, x, y + r, '#2a1c3c', 0.7));
  for (let i = 0; i < 36; i++) form(c, put(plank(r * 0.86, -4, r * 0.12, 8, 3), [x, y], (i / 36) * 2 * Math.PI), i % 2 ? '#e8b98c' : '#7c4a50');
  c.save();
  c.beginPath();
  c.arc(x, y, r * 0.84, 0, 2 * Math.PI);
  c.clip();
  for (let i = 0; i < many; i++) sock(c, x + r * 0.34 * Math.cos(i * 2.4 + 0.6), y + r * 0.36 * Math.sin(i * 2.4 + 0.6), r * 1.15, { inside: 0, angle: i * 1.9 + 0.3, lamp: LAMP13 });
  c.restore();
}
const layTable = () => art('table with two places', W, H, (c) => {
  part(c, plank(-20, -20, W + 40, H + 40), WOODS.oak, [960, -900], { edge: 0, wrap: 0.8, dark: 0.4 });
  const random = prng(613);
  for (let i = 0; i < 8; i++) {
    form(c, plank(i * 262 - 90, -20, 4, H + 40), rgba('#4a2c52', 0.5));
    for (let k = 0; k < 4; k++) { const x = i * 262 - 60 + 200 * random(); form(c, limb(spline([[x, -20], [x + 16 * random(), 400], [x - 12 * random(), 760], [x + 8, H + 20]], 24), [1, 2.4, 1.6, 1]), rgba('#7a4652', 0.34)); }
  }
  mat(c, 44, 40, 850, 1000, matter('#a79fd6', '#ded8f4', '#7a70b8', '#ffffff'));
  mat(c, 1026, 40, 850, 1000, matter('#efdcd2', '#fffaf0', '#c0a2b4', '#ffffff'));
});
/** The clock between the two places: the same time for both */
function clock13(c, t, s) {
  const [x, y, r] = [960, 560, 104];
  shade(c, oval([x + 8, y + 16], r), 0.45);
  part(c, oval([x, y], r), INKED, LAMP13, { edge: 0.06 });
  part(c, oval([x, y], r * 0.82), matter('#f6eee8', '#ffffff', '#c9bbdf', '#ffffff'), LAMP13, { edge: 0.03 });
  for (let i = 0; i < 12; i++) form(c, put(plank(r * 0.62, -3, r * 0.13, 6), [x, y], (i / 12) * 2 * Math.PI), '#5a5296');
  const turn = lin(s.w('four') - 0.3, s.w('slower') + 0.1, t) * 2 * Math.PI;
  c.beginPath();
  c.moveTo(x, y);
  c.arc(x, y, r * 0.56, -Math.PI / 2, -Math.PI / 2 + Math.min(turn, 6.28));
  c.closePath();
  c.fillStyle = rgba('#e0a63c', 0.55);
  c.fill();
  part(c, put(capsule([0, 14], [0, -r * 0.66], 6, 3), [x, y], turn), INKED, LAMP13, { edge: 0.1 });
  form(c, oval([x, y], 10), '#2f3274');
}
function tenToOne(ctx, t, s) {
  const share = lin(s.a, s.b, t);
  ctx.drawImage(layTable(), 0, 0, W, H);
  type(ctx, 'ROBOT', 104, 176, { size: 92, color: '#2b2a68' });
  type(ctx, 'YOU', 1816, 176, { size: 92, color: '#8a4a10', align: 'right' });
  basket(ctx, 146, 1004, 150, 5);
  basket(ctx, 1540, 1004, 150, 3);
  clock13(ctx, t, s);
  // his: one, and he still smooths it
  const rub = Math.sin(t * 2.6);
  sock(ctx, ...ONE, 470, { inside: 1, angle: -0.08, lamp: LAMP13 });
  part(ctx, capsule([-120, 700], [140 + 26 * rub, 520 + 12 * rub], 40, 30), STEEL, LAMP13, { edge: 0.06 });
  gripper(ctx, [252 + 26 * rub, 424 + 12 * rub], -0.72, 1.05, 18 + 8 * rub, LAMP13);
  // yours come out of the basket and out of your hand, four and then up to ten
  const [first, rest] = [s.w('four') - 0.2, s.w('ten') - 0.22];
  const starts = PLACES.map((_, i) => (i < 4 ? first + i * 0.1 : rest + (i - 4) * 0.13));
  const throwing = starts.reduce((sum, start) => sum + ring(t - start + 0.06, 1.6, 9), 0);
  const hand = [1772 + 16 * Math.sin(t * 13) - 46 * throwing, 966 + 12 * Math.cos(t * 13) - 54 * throwing];
  PLACES.forEach(([x, y], i) => {
    const come = at(t, starts[i], 0.28, s2);
    if (come <= 0) return;
    const land = ring(t - starts[i] - 0.26, 3, 7);
    const air = Math.sin(Math.PI * come);
    sock(ctx, mix(1660, x, come), mix(890, y, come), 246 * (mix(0.72, 1, come) + 0.22 * air), { inside: lin(0, 0.6, come), angle: -1.5 * (1 - come) + 0.16 * Math.sin(i * 2.3) + 0.05 * land, lamp: LAMP13, squash: 0.35 * land });
  });
  const busy = (t * 4.2) % 1;
  handT(ctx, ...hand, 1.05, { who: YOURS, pose: busy > 0.5 ? 'pinch' : 'grab', angle: -2.5, lamp: LAMP13, arm: 520, armR: [36, 74] });
  const slower = s2(lin(s.w('times') - 0.25, s.w('slower') - 0.05, t));
  if (slower > 0) {
    const words = '4–10× SLOWER';
    ctx.save();
    ctx.beginPath();
    ctx.rect(44, 0, 850, H);
    ctx.clip();
    type(ctx, words, mix(-840, 104, slower), 780 - 6 * share, { size: fit(ctx, words, 730), color: '#2b2a68' });
    ctx.restore();
  }
}
const downOnTable = {
  k: 'fn', lead: 0.4, dur: 0.95,
  fn(ctx, u, before, after, t, s) {
    const { zoom, x, y } = arenaView(t, s);
    flight(ctx, u, before, after, { a: [x + SOCK11.x * zoom, y + SOCK11.y * zoom, 0.46 * SOCK11.w * zoom], b: [...ONE, 0.46 * 470], m: [760, 540, 620], edge: (r) => oval([0, 0], r, r * 0.72, 0, 90) });
  },
};

// ── 6.14: the curtain ──
const DRAPE = matter('#6a5cb0', '#c9b6ec', '#352c78', '#fff0d8');
const DOOR = matter('#7f9fd0', '#e6f0ff', '#46549c', '#ffffff');
/** Two halves that close the picture: `gap` px are open in the middle. cloth 1 = a heavy curtain, 0 = the two leaves of a front door */
function halves(ctx, gap, cloth, t) {
  const folds = 8;
  for (const side of [-1, 1]) {
    const [outer, inner] = [960 + side * 1010, 960 + (side * gap) / 2];
    const wide = Math.abs(outer - inner);
    if (wide < 8) continue;
    const left = Math.min(outer, inner);
    form(ctx, plank(left, -60, wide, H + 120), mixHex(DOOR.ground, DRAPE.ground, cloth), sh(960, 0, outer, 0, mixHex(DOOR.dark, DRAPE.dark, cloth), 0.55));
    if (cloth > 0) for (let i = 0; i < folds; i++) {
      const [a, b] = [i / folds, (i + 1) / folds].map((share) => inner + (outer - inner) * (share + 0.012 * Math.sin(share * 20 + t * 2)));
      const [x0, x1] = [Math.min(a, b), Math.max(a, b)];
      const wave = 26 * cloth * Math.sin(i * 1.7);
      form(ctx, [[x0, -60], [x1, -60], [x1 + 4, H + 60 - wave], [x0 - 4, H + 60 + wave]], null, sh(x0 - 2, 0, x0 + (x1 - x0) * 0.62, 0, DRAPE.lit, 0.62 * cloth), sh(x1 + 2, 0, x1 - (x1 - x0) * 0.5, 0, DRAPE.dark, 0.9 * cloth));
    }
    const board = 1 - cloth;
    if (board > 0) {
      ctx.save();
      ctx.globalAlpha *= board;
      const on = (share) => inner + (outer - inner) * share;
      for (const [y, h] of [[70, 420], [560, 460]]) {
        const [x0, x1] = [Math.min(on(0.16), on(0.72)), Math.max(on(0.16), on(0.72))];
        part(ctx, plank(x0, y, x1 - x0, h, 6), { ...DOOR, ground: '#7494c8' }, [960, 1800], { edge: 0.03, wrap: 0.3 });
        part(ctx, plank(x0 + 20, y + 22, Math.max(4, x1 - x0 - 40), h - 44, 4), DOOR, [960, -900], { edge: 0.02 });
      }
      part(ctx, oval([on(0.08), 540], 24), matter('#e0a63c', '#ffe9a0', '#8a5528', '#fffbe2'), [960, -200], { edge: 0.1 });
      ctx.restore();
    }
    form(ctx, plank(inner - (side > 0 ? 0 : 12), -60, 12, H + 120), rgba('#1c1a48', 0.35));
  }
}
const SMALL = { x: 960, y: 700, w: 250 };
function demo(ctx, t, s) {
  const closed = s2(lin(s.a + 0.25, s.b - 0.12, t));
  const share = lin(s.a, s.b, t);
  form(ctx, plank(-10, -10, W + 20, H + 20), '#1b1f5c', sh(0, 0, 0, 900, '#3a3f98', 0.7));
  for (let i = 0; i < 9; i++) form(ctx, plank(i * 240 - 90, -20, 120, 860), rgba('#4d52ae', 0.28), sh(i * 240 - 90, 0, i * 240 + 20, 0, '#6b70cc', 0.4));
  form(ctx, plank(-10, 850, W + 20, 260), '#3a3278', sh(0, 850, 0, 1080, '#8f79c0', 0.5));
  form(ctx, [[900, -20], [1020, -20], [1400, 960], [520, 960]], null, sh(0, 900, 0, -200, '#fff6dc', 0.5));
  form(ctx, oval([960, 950], 440, 66), rgba('#fff0cf', 0.55));
  // a small round table, one golden sock, a card
  part(ctx, plank(944, 760, 32, 190), INKED, SPOT, { edge: 0.1 });
  part(ctx, oval([960, 952], 120, 20), INKED, SPOT, { edge: 0.08 });
  part(ctx, oval([960, 768], 264, 46), WOODS.white, SPOT, { edge: 0.02, wrap: 0.8 });
  form(ctx, oval([960, 758], 260, 42), '#f6eef0', orb(960, 750, 260, '#fffdf2', 1));
  halo(ctx, 960, 690, 300, '#ffd884', 0.6, { flat: 0.6 });
  sock(ctx, SMALL.x, SMALL.y, SMALL.w, { inside: 1, lamp: SPOT, angle: -0.04 });
  // the sign over it
  const sign = [960, 330 + 5 * osc(t, 0.5, 0)];
  for (const x of [-250, 250]) form(ctx, plank(sign[0] + x, -20, 5, sign[1] - 60), '#8f97dc');
  part(ctx, plank(sign[0] - 330, sign[1] - 94, 660, 200, 12), matter('#efe4ec', '#ffffff', '#9f94cc', '#ffffff'), [960, 1300], { edge: 0.02, wrap: 0.5 });
  type(ctx, 'A DEMO', sign[0], sign[1] + 66, { size: fit(ctx, 'A DEMO', 560), align: 'center', color: '#2b2a68' });
  halves(ctx, mix(1960 - 60 * share, 0, closed), 1 - lin(s.b - 0.12, s.b + 0.12, t), t);
}
/** The same golden sock on both pictures: the stage opens in its shape, long and flat */
const oneToStage = {
  k: 'fn', lead: 0.36, dur: 0.85,
  fn(ctx, u, before, after) {
    flight(ctx, u, before, after, { a: [...ONE, 0.46 * 470], b: [SMALL.x, SMALL.y, 0.46 * SMALL.w], m: [900, 560, 420], edge: (r) => plank(-r, -0.42 * r, 2 * r, 0.84 * r, 0.2 * r) });
  },
};
/** Both pictures show the same closed halves here */
const curtainIsDoor = { k: 'fn', lead: 0.12, dur: 0.24, fn: (ctx, u, before, after) => (u < 0.5 ? before(ctx) : after(ctx)) };

// ── 6.15: Monday morning ──
const STREET = 812;
const SUN15 = [420, -300];
const RUN = { h: 430 };
const runnerAt = (t, s) => mix(1010, 1290, lin(s.a, s.b, t));
/** Where the ankle is in a run, phase 0..1: [forward, up, turn] */
function stride(phase) {
  const u = ((phase % 1) + 1) % 1;
  return kf(u, [[0, 0], [1, 1]]) < 0.42 ? [mix(210, -230, u / 0.42), 0, u > 0.3 ? 0.9 * (u - 0.3) / 0.12 : 0] : [mix(-230, 210, s2((u - 0.42) / 0.58)), 210 * Math.sin(Math.PI * ((u - 0.42) / 0.58) ** 0.8), mix(0.9, -0.3, (u - 0.42) / 0.58)];
}
/** Your bare foot in the picture */
function monday(ctx, t, s) {
  const share = lin(s.a, s.b, t);
  wall(ctx, 'monday morning', (x, y) => 0.3 + 0.5 * clamp(y / 820) + 0.42 * around(380, 120, 760, 0.8)(x, y), SKY);
  halo(ctx, 400, 60, 480, '#fff2d0', 0.8);
  // the street on the way to work
  for (const [x, w, h, tone] of [[300, 220, 330, 0], [540, 250, 410, 1], [810, 200, 300, 2], [1030, 260, 450, 0], [1310, 220, 350, 1], [1540, 280, 430, 2]]) {
    part(ctx, plank(x, STREET - 24 - h, w, h + 20), matter(['#b9b3e0', '#d9c9e0', '#a9b8ea'][tone], '#fff3df', '#7f78c0', '#ffffff'), SUN15, { edge: 0.02 });
    part(ctx, [[x - 12, STREET - 20 - h], [x + w / 2, STREET - 100 - h], [x + w + 12, STREET - 20 - h]], matter('#7f74bc', '#ecc9c4', '#544a94', '#fff2dc'), SUN15, { edge: 0.03 });
    for (let row = 0; row < 3; row++) for (let i = 0; i < 3; i++) if ((row + 1) * 96 < h) form(ctx, plank(x + 26 + (i * (w - 40)) / 3, STREET - h + 26 + row * 96, 34, 48), '#6f7cc4', sh(x, 0, x + w, 0, '#fff3df', 0.4));
  }
  form(ctx, plank(-10, STREET - 24, W + 20, 60), '#cfc3e2', sh(300, 0, 1700, 0, '#fff0d8', 0.6));
  form(ctx, plank(-10, STREET + 22, W + 20, 300), '#6d68b4', sh(400, 800, 1500, 1100, '#a9a0dc', 0.8));
  for (let i = -1; i < 7; i++) form(ctx, plank(i * 320 + 40, STREET + 96, 170, 12, 2), '#e9e0f2');
  // the bus has the name of the day
  const drive = 120 * share + 420 * lin(s.w('Monday') + 0.25, s.b + 0.5, t) ** 2;
  bus(ctx, 1560 + drive, STREET + 46, t);
  // you, with one bare foot
  const x = runnerAt(t, s);
  const phase = (t - s.a) * 2.1;
  const feet = [stride(phase + 0.5), stride(phase)].map(([fx, up, turn], i) => ({ at: [fx * 0.95, -46 - up], turn, bare: i === 1 }));
  shade(ctx, oval([x + 40, STREET + 66], 120, 12), 0.45, '#2a2358');
  const lift = 34 * Math.abs(Math.sin(phase * 2 * Math.PI));
  const you = [x, STREET + 62, RUN.h];
  withLegs(ctx, you, CAST.you, feet, { lamp: SUN15, lift, t, lean: -1.4, wind: 0.9, arms: 'open', act: 0.9, l: 1, r: 0.3 });
  // inside the hall he has all the time in the world
  form(ctx, [[-10, 960], [W + 10, 960], [W + 10, H + 10], [-10, H + 10]], '#8a6f9a', sh(500, 940, 1200, 1100, '#ffe2bc', 0.7));
  const [rx, ry, rh] = [470, 1034, 900];
  shade(ctx, [[rx - 90, ry], [rx + 110, ry], [rx + 420, ry + 60], [rx + 120, ry + 60]], 0.45, '#2a2358');
  const turned = 0.3 + 0.25 * lin(s.a, s.b, t);
  const hold = [252, -604 + 6 * osc(t, 0.8, 0)];
  const [sx, sy] = [rx + (hold[0] + 34) * (rh / 1000), ry + (hold[1] + 12) * (rh / 1000)];
  robotS(ctx, rx, ry, rh, {
    who: SHELL.day, lamp: [1100, -300], nod: 0.3, mind: 0.7,
    far: { to: [hold[0] + 96, hold[1] - 6], pose: 'pinch' }, near: { to: hold, pose: 'pinch', front: () => {} },
  });
  sock(ctx, sx + 30, sy + 22, 226, { inside: turned, angle: 0.12 + 0.04 * osc(t, 0.8, 1), lamp: [1100, -300], shadow: 0, flip: true });
  // the door he stands in
  const open = q4(lin(s.a + 0.1, s.a + 0.62, t));
  halves(ctx, mix(0, 1720, open), 1 - lin(s.a - 0.12, s.a + 0.12, t), t);
}
const PAINT = matter('#5f8fd6', '#dcecff', '#2c4796', '#ffffff');
function bus(ctx, x, y, t) {
  const y0 = y - 3 * Math.abs(Math.sin(t * 9));
  shade(ctx, plank(x - 390, y - 10, 800, 24, 12), 0.5, '#2a2358');
  part(ctx, plank(x - 380, y0 - 400, 760, 372, 34), PAINT, SUN15, { edge: 0.02, wrap: 0.3 });
  form(ctx, plank(x - 380, y0 - 120, 760, 14), '#f3ebee');
  for (let i = 0; i < 5; i++) form(ctx, plank(x - 350 + i * 144, y0 - 262, 124, 118, 10), '#2c3a86', sh(x - 350 + i * 144, y0 - 262, x - 250 + i * 144, y0 - 150, '#cfe0ff', 0.75));
  part(ctx, plank(x - 350, y0 - 386, 560, 106, 10), INKED, [x, y0 + 700], { edge: 0.04 });
  type(ctx, 'MONDAY', x - 70, y0 - 300, { size: fit(ctx, 'MONDAY', 400), align: 'center', color: '#ffe9b8' });
  for (const wx of [-230, 230]) {
    part(ctx, oval([x + wx, y - 40], 54), INKED, SUN15, { edge: 0.06 });
    part(ctx, oval([x + wx, y - 40], 24), STEEL, SUN15, { edge: 0.1 });
    form(ctx, put(plank(-3, -20, 6, 40), [x + wx, y - 40], t * 12), '#2c3a86');
  }
}
/** The bare foot at time t as [x, y, r] */
export const bareFoot = (t, s) => {
  const [fx, up, turn] = stride((t - s.a) * 2.1);
  const lift = 34 * Math.abs(Math.sin((t - s.a) * 2.1 * 2 * Math.PI));
  const size = RUN.h / 1000;
  const [[dx, dy]] = put([[30, -17]], [0, 0], turn);
  return { spot: [runnerAt(t, s) + (fx * 0.95 + dx) * size, STREET + 62 + (-46 - up - lift + dy) * size, 74 * size], turn };
};

export { counterToTable };
export default (T, footToIron) => [
  { id: '6.10', draw: slow, out: tableToArena },
  { id: '6.11', draw: arena, out: downOnTable },
  { id: '6.13', draw: tenToOne, out: oneToStage },
  { id: '6.14', draw: demo, out: curtainIsDoor },
  { id: '6.15', draw: monday, out: footToIron },
];
