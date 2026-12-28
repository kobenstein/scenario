// Place nine, rows 3.06 to 3.09: the bathroom scale at our feet, the coat with nobody in it, the core of an atom, the hand full of light.
import {
  art, bk, blob, c3i, canvas, circlePts, clamp, form, H, halo, kf, lin, limb, memo, mix, mixHex, orb, orbIn, orbitStage, osc, plate, prng, q4, ring, rgba, rrPts, s2, scaled, sh, soft, spline, trace, type, W, zoomTo,
} from '../../../../bausatz/index.mjs';
import { drop, hand, handAt, handPath, makeThing, mixPose, POSE, space, turnedBody } from '../../../../bausatz/hands.mjs';
import { GOLD, WHO } from './look.mjs';
import * as my from './s3_parts.mjs';

const step16 = (u) => Math.round(clamp(u) * 16) / 16;
const clipTo = (ctx, path) => {
  ctx.beginPath();
  path(ctx);
  ctx.clip();
};

// ═══ 3.06 and 3.07 · the bathroom, one stage in metres: X right, Z away from us, the middle of the glass at (0, 0) ═══
const GLASS = 0.24; // radius
const TOP = 0.07; // height of the scale
const WALL = 1.5;
const COAT_Z = 0.42; // where the boots stand

/** 0 = we look down at ourselves, 1 = we have stepped back */
const steppedBack = (t, s) => q4(lin(s.w('ninety-nine') - 1.0, s.w('ninety-nine') + 0.12, t));
function bathCamera(t, s) {
  const e = steppedBack(t, s);
  const push = 1 + 0.012 * lin(s.a, s.a + 5, t) + 0.03 * s2(lin(s.w('stuff') - 0.5, s.w('stuff') + 0.9, t));
  return orbitStage({ px: [mix(960, 1150, e), mix(560, 818, e)], k: Math.exp(mix(Math.log(1120), Math.log(574), e)) * push, tilt: mix(1, 0.5, e) });
}
/** A flat outline on the floor or on the scale: points [X, Z] at height y */
const flat = (S, points, y = 0) => points.map(([x, z]) => S.pt(x, y, z));
const slab = (x, z, half, deep, radius, count = 72) => rrPts(x - half, z - deep, 2 * half, 2 * deep, radius, count);

function bathFloor(ctx, S, dark) {
  const d = step16(dark);
  const back = S.Y(0, WALL);
  form(ctx, [[-60, back], [W + 60, back], [W + 60, H + 60], [-60, H + 60]], mixHex('#254c55', '#17345f', d),
    sh(-200, 0, 1300, 700, mixHex('#4c8079', '#2a5a86', d), mix(0.6, 0.3, d)), sh(1980, 1100, 500, 200, mixHex('#0d2431', '#0a1a3c', d), 0.95));
  ctx.save();
  ctx.lineWidth = mix(4, 2.4, dark);
  ctx.strokeStyle = mixHex('#234e55', '#0d2145', dark);
  ctx.beginPath();
  for (let i = -21; i <= 14; i++) {
    ctx.moveTo(...S.pt(i * 0.15, 0, -0.9));
    ctx.lineTo(...S.pt(i * 0.15, 0, WALL));
  }
  for (let j = -6; j <= 10; j++) {
    ctx.moveTo(...S.pt(-3.2, 0, j * 0.15));
    ctx.lineTo(...S.pt(2.2, 0, j * 0.15));
  }
  ctx.stroke();
  ctx.fillStyle = mixHex('#17383f', '#0a1836', dark);
  ctx.beginPath();
  for (let i = -10; i <= 7; i++) {
    for (let j = -3; j <= 5; j++) {
      const [x, z] = [i * 0.3, j * 0.3];
      trace(ctx, flat(S, [[x - 0.032, z], [x, z - 0.032], [x + 0.032, z], [x, z + 0.032]]));
    }
  }
  ctx.fill();
  ctx.restore();
}
/** Morning light through a window with six panes, lying across the floor */
const panes = (S, y = 0) => [0, 1].flatMap((i) => [0, 1, 2].map((j) => {
  const place = (u, v) => [-1.02 + 0.62 * u + 0.5 * v, -0.62 + 0.2 * u + 0.5 * v];
  const [u, v] = [i * 0.98, j * 0.76];
  return flat(S, [place(u, v), place(u + 0.9, v), place(u + 0.9, v + 0.69), place(u, v + 0.69)], y);
}));

/** The mat. spread 0 = as it lies there, 1 = it still is the whole snowy ground */
function mat(ctx, S, spread, dark) {
  const d = step16(dark);
  const random = prng(12);
  const [half, deep] = [0.66 + 1.7 * spread, 0.66 + 1.5 * spread];
  const wool = slab(0, 0.13, half, deep, 0.13 + 0.4 * spread, 420).map(([x, z], i) => { // tufts stick out all round
    const out = 0.004 + 0.0085 * Math.abs(Math.sin(i * 0.95)) + 0.004 * random();
    return [x + (out * x) / half, z + (out * (z - 0.13)) / deep];
  });
  form(ctx, flat(S, wool.map(([x, z]) => [x + 0.03, z - 0.035])), rgba(mixHex('#0f2a33', '#081430', d), 0.6));
  form(ctx, flat(S, wool), mixHex('#77728a', '#34507d', d), sh(100, -200, 1100, 800, mixHex('#dcb994', '#54749f', d), 0.75), sh(1800, 1100, 600, 200, mixHex('#2b3a58', '#152c57', d), 0.95), (c) => {
    if (spread > 0.98) return;
    c.globalAlpha *= 0.5 * (1 - spread);
    c.strokeStyle = mixHex('#474a66', '#1c386a', d);
    c.lineWidth = mix(5, 2.5, dark);
    for (let j = 0; j < 27; j++) {
      const z = -0.55 + j * 0.05;
      c.setLineDash([mix(17, 8, dark), mix(9, 4, dark)]);
      c.lineDashOffset = (j % 2) * 13;
      c.beginPath();
      c.moveTo(...S.pt(-0.68, 0, z));
      c.lineTo(...S.pt(0.68, 0, z));
      c.stroke();
    }
  });
}

/** The glass with its ring and its numbers, 300 px in radius, middle at (360, 360). The 9 and the needle are drawn on top of it */
const dial = () => art('dial', 720, 720, (c) => {
  c.translate(360, 360);
  form(c, (q) => q.arc(0, 0, 344, 0, 7), '#8d9bc0', sh(-260, -260, 60, 60, '#ffffff', 1), sh(280, 270, 0, 0, '#26356b', 1));
  form(c, (q) => q.arc(0, 0, 318, 0, 7), '#4a5b91', sh(260, 260, -80, -80, '#e9eefb', 1), sh(-250, -250, 0, 0, '#1c2a5c', 0.9));
  form(c, (q) => q.arc(0, 0, 303, 0, 7), '#dccdb8', orbIn(0, 0, 304, '#8f7f98', 0.85), sh(230, 280, -60, -40, '#9588a8', 0.8), orb(-90, -120, 260, '#fff6e2', 0.9));
  c.strokeStyle = '#41579b';
  for (let i = 0; i < 100; i++) {
    const angle = (i / 100) * 2 * Math.PI;
    const long = i % 10 === 0;
    c.lineWidth = long ? 7 : 3;
    c.beginPath();
    c.moveTo(Math.sin(angle) * (long ? 124 : 136), -Math.cos(angle) * (long ? 124 : 136));
    c.lineTo(Math.sin(angle) * 152, -Math.cos(angle) * 152);
    c.stroke();
  }
  for (let i = -4; i <= 5; i++) {
    if (i === 0) continue;
    const angle = (i * Math.PI) / 5;
    type(c, String(9 + i), Math.sin(angle) * 226, -Math.cos(angle) * 226 + 35, { size: 106, color: '#4b5b9c', align: 'center' });
  }
}, 1);
/** Angle of the needle in radians, 0 = at the nine */
function needleAngle(t, s) {
  const stop = s.w('nine') + 0.06;
  if (t >= stop) return 0;
  const left = stop - t;
  return 1.05 * left ** 1.25 * Math.cos(5.4 * left) * Math.min(1, 0.4 + left);
}
function scale(ctx, S, t, s, dark) {
  const d = step16(dark);
  const body = slab(0, 0.14, 0.46, 0.48, 0.13);
  form(ctx, flat(S, body.map(([x, z]) => [x * 1.02 + 0.045, z - 0.05])), rgba(mixHex('#0f2230', '#060f28', d), 0.65));
  for (let i = 0; i <= 7; i++) form(ctx, flat(S, body, (TOP * i) / 7), mixHex(mixHex('#4a5f74', '#0b1a3f', d), mixHex('#a9b4bd', '#3a5c93', d), i / 7));
  form(ctx, flat(S, body, TOP), mixHex('#bfc4c6', '#3b5f96', d), sh(300, 60, 1000, 700, mixHex('#fff3d6', '#7a97be', d), 0.9), sh(1600, 1000, 900, 400, mixHex('#53708a', '#142c5a', d), 0.95));
  form(ctx, flat(S, slab(0, 0.14, 0.425, 0.445, 0.1), TOP), mixHex('#24387f', '#0f2150', d), sh(340, 100, 1100, 800, mixHex('#4766b4', '#24457c', d), 0.8), sh(1500, 1000, 1000, 500, '#0d1a4c', 0.9), (c) => {
    c.strokeStyle = mixHex('#132566', '#0a1739', d);
    c.lineWidth = mix(9, 4, dark);
    c.beginPath();
    for (let i = -11; i <= 11; i++) {
      c.moveTo(...S.pt(i * 0.037, TOP, -0.34));
      c.lineTo(...S.pt(i * 0.037, TOP, 0.62));
    }
    c.stroke();
  });
  if (dark < 1) {
    ctx.save();
    ctx.beginPath();
    trace(ctx, flat(S, body, TOP));
    ctx.clip();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha *= 0.4 * (1 - dark);
    for (const pane of panes(S, TOP)) form(ctx, pane, '#d9b98a');
    ctx.restore();
  }

  // everything on the glass is drawn flat and then laid onto the scale
  const [ox, oy] = S.pt(0, TOP, 0);
  const [ax, ay] = S.pt(GLASS, TOP, 0);
  const [bx, by] = S.pt(0, TOP, -GLASS);
  ctx.save();
  ctx.transform((ax - ox) / 300, (ay - oy) / 300, (bx - ox) / 300, (by - oy) / 300, ox, oy);
  if (dark > 0) halo(ctx, 0, 0, 520, GOLD.deep, 0.5 * dark, { grain: 0.3 });
  ctx.drawImage(dial(), -360, -360, 720, 720);
  if (dark > 0) form(ctx, (q) => q.arc(0, 0, 303, 0, 7), null, sh(0, 330, 0, -120, '#0f2150', 0.72 * d), orb(0, -260, 330, '#ffd873', 0.5 * d));
  const landed = lin(s.w('nine') - 0.02, s.w('nine') + 0.3, t);
  const big = 1 + 0.16 * Math.sin(Math.PI * landed);
  ctx.save();
  ctx.translate(0, -222);
  ctx.scale(big, big);
  type(ctx, '9', 0, 62, { size: 196, align: 'center', color: mixHex('#7f8fc4', '#0b1550', s2(landed)) });
  ctx.restore();
  const angle = needleAngle(t, s);
  const needle = (dx, dy, colour, ...light) => {
    ctx.save();
    ctx.translate(dx, dy);
    ctx.rotate(angle);
    form(ctx, [[-10, 52], [10, 52], [8, -40], [1.5, -144], [-1.5, -144], [-8, -40]], colour, ...light);
    ctx.restore();
  };
  needle(8, 12, rgba('#5c4b52', 0.3));
  needle(0, 0, '#0e1a50', sh(-10, 0, 6, 0, '#4f7be0', 0.8));
  form(ctx, (q) => q.arc(0, 0, 25, 0, 7), '#c8d2ea', sh(-22, -22, 8, 8, '#ffffff', 1), sh(24, 24, -4, -4, '#33457f', 1));
  // the window mirrored in the glass
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha *= 0.34 * (1 - 0.8 * dark);
  ctx.beginPath();
  ctx.arc(0, 0, 300, 0, 7);
  ctx.clip();
  const slide = 26 * Math.sin(0.8 * (t - s.a));
  for (const x of [-190, -70]) form(ctx, [[x + slide, -300], [x + 92 + slide, -300], [x - 118 + slide, 300], [x - 210 + slide, 300]], '#ffffff', sh(0, 300, 0, -120, '#000000', 0.9));
  ctx.restore();
}

/** One of our bare feet, seen from above: the tips of the toes at (0, 0), it lies downwards. px as in the first picture. wiggle −1..1 */
function foot(ctx, x, y, size, side, wiggle) {
  const [base, lit, shade] = WHO.you.look.skin;
  scaled(ctx, x, y, size, (c) => {
    c.scale(side, 1);
    form(c, (q) => blob(q, [[-70, 66], [-64, 400], [120, 400], [124, 196], [112, 92], [20, 40]]), 'rgba(9,18,62,.45)');
    form(c, (q) => blob(q, [[-84, 70], [-86, 200], [-60, 460], [84, 460], [108, 230], [98, 108], [16, 46]], { k: 0.42 }), base, sh(side * -90, 100, side * 20, 160, lit, 0.95), sh(side * 118, 240, side * 20, 220, shade, 0.9), orb(-20, 190, 90, lit, 0.35));
    const toes = [[86, 84, 15], [66, 54, 17], [38, 30, 19], [5, 13, 20.5], [-48, 3, 33]];
    for (const [i, [tx, ty, r]] of toes.entries()) {
      const lift = (i === 4 ? 1 : 0.55) * 9 * wiggle * (i % 2 ? 1 : 0.8);
      form(c, limb([[tx * 0.86, ty + 104], [tx, ty + 52], [tx + 0.05 * tx, ty + r + lift]], [r * 0.78, r * 0.86, r], 26), base, sh(tx - side * r, ty, tx + side * 0.5 * r, ty + 20, lit, 0.95), sh(tx + side * (r + 2), ty + 40, tx, ty + 30, shade, 0.6), sh(tx, ty + 112, tx, ty + 56, base, 1));
      form(c, (q) => q.ellipse(tx + 0.03 * tx, ty + 0.72 * r + lift, 0.56 * r, 0.6 * r, 0, 0, 7), '#e6b08a', sh(0, ty, 0, ty + 1.4 * r, '#ffe3c4', 0.9));
    }
  });
}
/** The hem of our own coat, right below our eyes */
function ownHem(ctx, y) {
  const [base, lit, shade] = WHO.you.look.coat;
  form(ctx, (q) => blob(q, [[-160, 1300 + y, 1], [40, 1050 + y], [330, 922 + y], [660, 876 + y], [960, 862 + y], [1260, 876 + y], [1590, 922 + y], [1880, 1050 + y], [2080, 1300 + y, 1]], { k: 0.4 }), base,
    sh(960, 1250 + y, 960, 900 + y, shade, 0.9), sh(300, 860 + y, 520, 1040 + y, lit, 0.95), sh(960, 850 + y, 960, 900 + y, lit, 0.7),
    ...[430, 700, 1190, 1470].map((x) => sh(x + (x - 960) * 0.18, 1000 + y, x - (x < 960 ? -1 : 1) * 70, 1000 + y, shade, 0)),
    (c) => {
      for (const [x0, x1, wide] of [[560, 420, 34], [790, 730, 26], [1180, 1236, 28], [1390, 1540, 36]]) form(c, [[x0, 868 + y], [x0 + 8, 868 + y], [x1 + wide, 1200 + y], [x1 - wide, 1200 + y]], null, sh(x1 - wide, 1000 + y, x1 + wide, 1000 + y, shade, 0.7));
    });
  ctx.strokeStyle = shade;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(950, 864 + y);
  ctx.lineTo(944, 1140 + y);
  ctx.moveTo(976, 864 + y);
  ctx.lineTo(980, 1140 + y);
  ctx.stroke();
  form(ctx, (q) => q.arc(961, 912 + y, 17, 0, 7), '#c98a2a', sh(948, 900 + y, 968, 918 + y, '#fff3c4', 1), sh(976, 926 + y, 956, 906 + y, shade, 0.9));
}

function bathWall(ctx, S) {
  const foot = S.Y(0, WALL);
  if (foot < -10) return;
  const k = S.k(WALL);
  const x0 = S.X(0, WALL);
  form(ctx, [[-60, -60], [W + 60, -60], [W + 60, foot], [-60, foot]], '#1c4470', sh(-100, 0, 700, 0, '#0c2348', 0.95), sh(0, -80, 0, 330, '#0d2248', 0.7), orb(x0 + 0.02 * k, foot - 0.62 * k, 2.1 * k, '#8b8a52', 0.6));
  ctx.save();
  ctx.strokeStyle = 'rgba(8,24,56,.75)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let j = 0; j <= 14; j++) {
    const y = foot - (0.14 + j * 0.115) * k;
    ctx.moveTo(-60, y);
    ctx.lineTo(W + 60, y);
    for (let i = -14; i <= 10; i++) {
      const x = x0 + (i * 0.25 + (j % 2) * 0.125) * k;
      ctx.moveTo(x, y);
      ctx.lineTo(x, y - 0.115 * k);
    }
  }
  ctx.stroke();
  ctx.restore();
  form(ctx, [[-60, foot - 0.14 * k], [W + 60, foot - 0.14 * k], [W + 60, foot], [-60, foot]], '#0d2450', sh(x0, foot - 0.14 * k, x0, foot, '#33548a', 0.8), orb(x0, foot, 1.3 * k, '#c8963a', 0.55));
  // a shelf with a glass and the toothbrush that we need in a moment
  const [sx, sy] = [x0 + 1.17 * k, foot - 0.62 * k];
  form(ctx, [[sx - 0.32 * k, sy], [sx + 0.7 * k, sy], [sx + 0.7 * k, sy + 0.045 * k], [sx - 0.32 * k, sy + 0.045 * k]], '#6d86b4', sh(sx - 0.34 * k, sy, sx + 0.2 * k, sy, '#ffe2a0', 0.9), sh(0, sy + 0.05 * k, 0, sy, '#152c58', 0.9));
  form(ctx, limb([[sx + 0.02 * k, sy - 0.03 * k], [sx + 0.05 * k, sy - 0.25 * k], [sx + 0.1 * k, sy - 0.46 * k]], [0.012 * k, 0.012 * k, 0.014 * k], 20), '#e9e2d4', sh(sx, sy, sx + 0.06 * k, sy, '#ffe9b0', 0.9));
  form(ctx, [[sx + 0.05 * k, sy - 0.47 * k], [sx + 0.09 * k, sy - 0.35 * k], [sx + 0.045 * k, sy - 0.345 * k], [sx + 0.005 * k, sy - 0.455 * k]], '#7fb4dc');
  form(ctx, [[sx - 0.075 * k, sy - 0.2 * k], [sx + 0.075 * k, sy - 0.2 * k], [sx + 0.062 * k, sy], [sx - 0.062 * k, sy]], 'rgba(150,186,226,.34)', sh(sx - 0.08 * k, sy, sx, sy, '#ffe9b0', 0.8));
}

/** Our raincoat, buttoned up, with light in it instead of us. Units: millimetres, the soles of its boots at (0, 0), 1150 high. glow 0..1 */
function emptyCoat(ctx, x, y, size, t, glow, thimble) {
  const [base, lit, shade] = ['#e9a31f', '#ffe07a', '#8a4f12'];
  const sway = osc(t, 1, 0.4, 0.9);
  scaled(ctx, x, y, size, (c) => {
    halo(c, 0, -640, 1050, '#d99a2c', 0.6 * glow, { grain: 0.5 });
    halo(c, 0, -930, 420, GOLD.base, 0.5 * glow, { grain: 0.3 });
    form(c, (q) => blob(q, [[-252, -262], [0, -300], [252, -262], [160, -206], [0, -196], [-160, -206]]), '#ffce4e', orb(0, -240, 230, GOLD.core, 1));
    // the light falls into the boots: no legs
    for (const side of [-1, 1]) {
      const bx = side * 118;
      form(c, [[bx - 62, -236], [bx + 62, -236], [bx + 44, -178], [bx - 44, -178]], null, sh(bx, -240, bx, -150, GOLD.core, 0.9));
    }
    thimble(c);
    for (const side of [-1, 1]) {
      const bx = side * 118;
      form(c, (q) => blob(q, [[bx - 52, -188, 1], [bx - 46, -100], [bx - 60 - 6 * side, -34], [bx - 62, 0, 1], [bx + 62, 0, 1], [bx + 60 - 6 * side, -34], [bx + 46, -100], [bx + 52, -188, 1]], { k: 0.4 }), '#2c4292',
        sh(bx, -196, bx, -96, '#c79a4a', 0.75), sh(bx + side * 62, -60, bx, -60, '#101c4c', 0.9), sh(bx, 6, bx, -30, '#0b1438', 0.9), sh(bx - side * 60, -110, bx - side * 20, -100, '#7f9be0', 0.7));
      form(c, (q) => q.ellipse(bx, -188, 52, 15, 0, 0, 7), '#ffd75e', orb(bx, -188, 44, GOLD.core, 1));
    }
    // the sleeves hang a little away from it, as if arms were in them
    for (const side of [-1, 1]) {
      c.save();
      c.translate(side * 172, -812);
      c.rotate(side * (0.03 + 0.022 * sway * side));
      const end = [side * 146, 356];
      form(c, [[side * 96, 356], [side * 206, 330], [side * 330, 640], [side * 60, 660]], null, sh(...end, side * 190, 640, GOLD.light, 0.5 * glow));
      form(c, limb([[0, 6], [side * 74, 170], end], [76, 72, 64], 60), base, orb(side * 60, 150, 190, '#ffd257', 0.85), sh(side * 196, 200, side * 70, 180, shade, 0.85), sh(side * -30, 130, side * 40, 170, shade, 0.6), sh(end[0], end[1] + 70, end[0] - side * 30, end[1] - 90, lit, 0.9));
      c.translate(...end);
      c.rotate(side * -0.3);
      form(c, (q) => q.ellipse(0, 38, 66, 25, 0, 0, 7), GOLD.light, orb(0, 40, 60, '#fffdf0', 1));
      halo(c, 0, 44, 190, GOLD.light, 0.6 * glow, { grain: 0.3 });
      c.restore();
    }
    // the hood: we look into it and see its back
    form(c, (q) => blob(q, [[-126, -840], [-166, -960], [-128, -1090], [0, -1152], [128, -1090], [166, -960], [126, -840], [0, -806]]), base, sh(-170, -960, -70, -950, shade, 0.85), sh(170, -960, 70, -950, shade, 0.85), sh(0, -1160, 0, -1060, lit, 0.9));
    form(c, (q) => blob(q, [[-84, -858], [-108, -966], [-78, -1054], [0, -1090], [78, -1054], [108, -966], [84, -858], [0, -832]]), '#f3b73a', orb(0, -950, 128, '#fff6cf', 1), orbIn(0, -960, 132, '#b7701b', 0.75), (q) => {
      q.strokeStyle = 'rgba(160,98,24,.5)';
      q.lineWidth = 5;
      q.beginPath();
      q.moveTo(4, -1090);
      q.quadraticCurveTo(12, -960, 2, -830);
      q.stroke();
    });
    halo(c, 0, -952, 330, GOLD.light, 0.62 * glow, { grain: 0.25 });
    // the body
    form(c, (q) => blob(q, [[-128, -852], [-206, -806], [-214, -560], [-268, -256], [-130, -232], [0, -224], [130, -232], [268, -256], [214, -560], [206, -806], [128, -852], [0, -826]], { k: 0.4 }), base,
      orb(0, -520, 330, '#ffd55c', 0.95), sh(-280, -400, -110, -420, shade, 0.9), sh(280, -400, 110, -420, shade, 0.9), sh(0, -215, 0, -330, '#ffdf83', 0.9), sh(0, -870, 0, -760, lit, 0.7));
    c.strokeStyle = 'rgba(138,79,18,.8)';
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(-30, -822);
    c.lineTo(-34, -230);
    c.moveTo(34, -822);
    c.lineTo(38, -228);
    c.moveTo(-204, -716);
    c.quadraticCurveTo(-110, -690, -32, -694);
    c.moveTo(204, -716);
    c.quadraticCurveTo(110, -690, 35, -694);
    c.stroke();
    for (let i = 0; i < 5; i++) { // light comes out between the buttons
      const by = -790 + i * 124;
      if (i < 4) {
        form(c, (q) => blob(q, [[34, by + 26, 1], [47, by + 62], [36, by + 100, 1], [29, by + 62]]), '#fffbe0');
        halo(c, 40, by + 62, 62, GOLD.light, 0.75 * glow, { grain: 0.2 });
      }
      form(c, (q) => q.arc(3, by, 17, 0, 7), '#a8691d', sh(-12, by - 12, 8, by + 6, '#ffe9a6', 1), sh(18, by + 16, 0, by, '#5c330d', 0.9));
    }
    for (const side of [-1, 1]) {
      const px = side * 132;
      form(c, [[px - 58, -470], [px + 58, -470], [px + 56, -424], [px - 56, -424]], '#dd9519', sh(px, -470, px, -424, lit, 0.5), sh(px, -418, px, -440, shade, 0.8));
      form(c, [[px - 50, -423], [px + 50, -423], [px + 44, -415], [px - 44, -415]], '#fff1b4');
      // strings of the hood
      const swing = 5 * sway * side;
      form(c, limb([[side * 40, -838], [side * 50 + swing * 0.4, -770], [side * 46 + swing, -706]], [4.5, 4, 4], 16), '#7a4511');
      form(c, (q) => q.ellipse(side * 46 + swing, -694, 8, 17, 0, 0, 7), '#5c330d', sh(side * 46 - 8, -694, side * 46 + 6, -694, '#d9a04a', 0.8));
    }
  });
}
/** A thimble full of grey dust, in the units of the coat. show 0..1 = the moment it is named */
const thimble = (show) => (c) => {
  c.translate(0, 34);
  const puff = Math.sin(Math.PI * lin(0, 1, show));
  form(c, (q) => q.ellipse(4, 2, 44, 9, 0, 0, 7), 'rgba(5,12,36,.55)');
  form(c, (q) => blob(q, [[-30, -60], [-16, -80 - 4 * puff], [2, -90 - 8 * puff], [20, -78 - 3 * puff], [30, -60], [0, -52]]), '#8d8f9e', sh(0, -92, 0, -60, '#c9cbd6', 0.9));
  form(c, (q) => blob(q, [[-34, -62, 1], [-24, 0, 1], [24, 0, 1], [34, -62, 1], [0, -56]], { k: 0.3 }), '#9fb0d2', sh(-34, -30, 4, -30, '#ffe6a6', 0.95), sh(34, -30, 4, -30, '#33457c', 0.9));
  c.fillStyle = 'rgba(40,56,104,.55)';
  for (let j = 0; j < 3; j++) for (let i = -2; i <= 2; i++) c.fillRect(i * 11 + (j % 2) * 5 - 3, -46 + j * 13, 5, 5);
  if (puff > 0) halo(c, 0, -76, 90 + 30 * puff, '#c5cbe0', 0.55 * puff, { grain: 0.8 });
  c.translate(0, -34);
};

/** spread = how much of the mat still is snow, 0 when the picture stands */
function sceneScale(ctx, t, s, { spread = 0, coat = 1 } = {}) {
  const S = bathCamera(t, s);
  const e = steppedBack(t, s);
  const dark = s2(lin(0.15, 0.85, e));
  if (e > 0) bathWall(ctx, S);
  bathFloor(ctx, S, dark);
  mat(ctx, S, spread, dark);
  if (dark < 1) {
    ctx.save();
    ctx.globalAlpha *= 0.78 * (1 - dark) * (1 - spread);
    for (const pane of panes(S)) form(ctx, pane, '#fff1c9', sh(1700, 900, 900, 300, '#ffd996', 0.6));
    ctx.restore();
  }
  // the light of the coat on the floor comes with the coat
  if (dark > 0.3) halo(ctx, S.X(0, 0.3), S.Y(0, 0.3), 1000, '#c98f2a', 0.42 * lin(0.3, 1, dark), { flat: 0.4, grain: 0.7 });
  scale(ctx, S, t, s, dark);
  if (e > 0 && coat) {
    const [cx, cy] = S.pt(0, TOP, COAT_Z);
    const stuff = s.w('stuff');
    const tag = s2(lin(stuff - 0.18, stuff + 0.22, t));
    if (tag > 0) {
      const k = S.k(COAT_Z - 0.06);
      const y = S.Y(TOP + 0.045, COAT_Z - 0.06);
      const from = S.X(0.05, COAT_Z - 0.06);
      const to = S.X(0.56, COAT_Z - 0.06);
      ctx.strokeStyle = '#d5d9e6';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(from, y);
      ctx.lineTo(mix(from, to, tag), y);
      ctx.stroke();
      type(ctx, 'STUFF', to + 0.04 * k, y - 0.012 * k, { size: 34, font: 'sans', weight: 600, sp: 9, color: '#dfe4f2', a: s2(lin(stuff, stuff + 0.25, t)) });
      type(ctx, '1 %', to + 0.036 * k, y + 0.17 * k, { size: 118, color: '#eef1fa', a: s2(lin(stuff + 0.06, stuff + 0.32, t)) });
    }
    const lands = s2(lin(0, 0.3, t - (s.w('ninety-nine') - 1.0))); // it comes down onto the scale from above, its light with it
    emptyCoat(ctx, cx, cy - 420 * (1 - lands), S.k(COAT_Z) / 1000, t, lands * mix(0.7, 1, dark) * (1 + 0.05 * osc(t, 1, 0, 1.7)), thimble(lin(stuff - 0.05, stuff + 0.9, t)));
    const [nine, percent] = [s.w('ninety-nine'), s.w('percent')];
    const wall = S.k(WALL) / 380;
    const write = (text, x, y, when, options) => {
      const u = bk(lin(when, when + 0.42, t), 1.2);
      if (t <= when) return;
      ctx.save();
      ctx.globalAlpha *= clamp(1.6 * u);
      type(ctx, text, S.X(x, WALL), S.Y(y, WALL) + 26 * (1 - u), options);
      ctx.restore();
    };
    if (t > nine - 0.1) halo(ctx, S.X(-1.8, WALL), S.Y(0.5, WALL), 520, '#c98f2a', 0.5 * s2(lin(nine - 0.1, nine + 0.5, t)), { flat: 0.5, grain: 0.6 });
    write('99', -2.4, 0.15, nine - 0.06, { size: 372 * wall, color: '#ffdf86' });
    write('%', -1.47, 0.15, percent - 0.1, { size: 232 * wall, color: '#ffdf86' });
    write('ENERGY', -2.36, 0.92, percent + 0.28, { size: 58 * wall, font: 'sans', weight: 600, sp: 21, color: '#ffeab4' });
  }
  const step = s2(lin(0.02, 0.5, e));
  if (step < 1) {
    const wiggle = ring(t - s.w('scale') + 0.1, 3.2, 3.4) + 0.5 * ring(t - s.a - 0.15, 2.2, 3.2);
    for (const side of [-1, 1]) {
      const [x, y] = S.pt(side * 0.335, TOP, -0.13);
      foot(ctx, x, y + 1000 * step, (S.k(-0.13) / 1222) * 0.98, side, wiggle * (side > 0 ? 1 : -0.7));
    }
    ownHem(ctx, 620 * step + 5 * osc(t, 1, 0, 1.4));
  }
}

/** 3.05 → 3.06: we look down. The snow at our feet draws together until it is a bath mat */
const MORE_SNOW = 150; // px of the winter picture below its lower edge, so that its snow and its legs reach under the rim of the mat
const tallPage = memo('winter page, taller', () => canvas(W, H + MORE_SNOW));
export const snowToMat = (next) => ({
  k: 'fn',
  lead: 0.42,
  dur: 1.15,
  fn(ctx, u, before, after, t) {
    const tilt = s2(lin(0, 0.66, u));
    const down = (H + 275) * tilt; // the mat has to start below the picture
    const edge = H + 275 - down;
    const rim = Array.from({ length: 67 }, (_, i) => [i * 30 - 30, edge - 210 - 34 * Math.sin((i * 30 - 30) * 0.0052 + 0.8) - 12 * Math.sin((i * 30 - 30) * 0.017)]);
    const [winter, c] = tallPage;
    c.reset();
    before(c);
    ctx.drawImage(winter, 0, -down);
    ctx.save();
    ctx.lineJoin = 'round';
    for (const [wide, a] of [[74, 0.1], [48, 0.13], [24, 0.18]]) { // the thick wool throws its shade on the snow
      ctx.strokeStyle = rgba('#0a1440', a);
      ctx.lineWidth = wide;
      ctx.beginPath();
      trace(ctx, rim, false);
      ctx.stroke();
    }
    ctx.beginPath();
    trace(ctx, [...rim, [W + 60, 2 * H + 500], [-60, 2 * H + 500]]);
    ctx.clip();
    ctx.translate(0, edge);
    sceneScale(ctx, t, next, { spread: 1 - s2(lin(0.38, 1, u)) });
    ctx.restore();
  },
});

// ═══ 3.08 · in the light: the core of an atom ═══
const PHI = (1 + Math.sqrt(5)) / 2;
/** Twelve places round a middle, all equally far apart: the corners of an icosahedron, length 1 */
const CORNERS = [-1, 1].flatMap((a) => [-PHI, PHI].flatMap((b) => [[0, a, b], [a, b, 0], [b, 0, a]])).map((p) => p.map((v) => v / Math.hypot(1, PHI)));
const BANDS = CORNERS.flatMap((a, i) => CORNERS.flatMap((b, j) => (j > i && Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 1.1 ? [[i, j]] : [])));
const CORE = { x: 700, y: 545, r: 250, ball: 68 };
const FAR = [1500, 330]; // how far one of them gets
const turned = ([x, y, z], yaw, pitch) => {
  const [x1, z1] = [x * Math.cos(yaw) + z * Math.sin(yaw), z * Math.cos(yaw) - x * Math.sin(yaw)];
  return [x1, y * Math.cos(pitch) - z1 * Math.sin(pitch), y * Math.sin(pitch) + z1 * Math.cos(pitch)];
};
const RUNAWAY = 7;

/** How far it has pulled away, 0..1 */
const pull = (t, s) => {
  const [force, back] = [s.w('force'), s.w('together') + 0.02];
  if (t > back) return (1 - c3i(lin(back, back + 0.17, t))) - 0.16 * ring(t - back - 0.17, 2.6, 5);
  return kf(t, [[force - 0.15, 0], [force + 0.55, 0.42, s2], [force + 0.8, 0.33, s2], [force + 1.45, 0.76, s2], [force + 1.7, 0.69, s2], [back, 1, s2]]);
};
function atomCore(ctx, t, s, gather = 0) {
  const back = s.w('together') + 0.19;
  const flash = t > back ? s2(lin(0, 0.17, t - back)) * Math.exp(-2.1 * (t - back)) : 0; // it swells over five pictures, so nothing flashes
  const power = 1 + 1.3 * flash;
  const away = pull(t, s);
  const yaw = 0.5 + 0.34 * (t - s.w('force'));
  const balls = CORNERS.map((corner, i) => {
    const [x, y, z] = turned(corner, yaw, 0.5 + 0.12 * Math.sin(t * 0.7));
    const storm = 6 + 5 * away;
    const r = CORE.r * (1 + 0.05 * Math.sin(t * 2.1 + i) + 0.14 * ring(t - back, 3, 3.5));
    return { i, x: CORE.x + r * x + storm * Math.sin(t * 9 + 2.3 * i), y: CORE.y + r * y + storm * Math.sin(t * 8 + 4.1 * i), z };
  });
  const lost = balls[RUNAWAY];
  const home = [lost.x, lost.y];
  lost.x = mix(lost.x, FAR[0], away) + (away > 0.1 ? 3 * Math.sin(t * 43) * away : 0);
  lost.y = mix(lost.y, FAR[1], away) + (away > 0.1 ? 3 * Math.sin(t * 51) * away : 0);
  for (const ball of balls) { // the others are dragged along a little
    if (ball === lost || away <= 0) continue;
    const near = Math.max(0, 1 - Math.hypot(ball.x - home[0], ball.y - home[1]) / 420);
    ball.x += 90 * near * away;
    ball.y -= 26 * near * away;
  }
  const things = [
    ...balls.map((ball) => ({ z: ball.z, draw: () => ballOf(ctx, ball, power) })),
    ...BANDS.map(([i, j]) => {
      const [a, b] = [balls[i], balls[j]];
      return { z: Math.min(a.z, b.z) - 0.01, draw: // always behind both of its balls: sorted by its middle it jumped in front of one of them while they turn
 () => band(ctx, a, b, t, power, i === RUNAWAY || j === RUNAWAY ? away : 0) };
    }),
    { z: 0, draw: () => halo(ctx, CORE.x, CORE.y, 300, GOLD.light, 0.75 + 0.25 * flash, { grain: 0.4 }) },
  ].sort((a, b) => a.z - b.z);
  halo(ctx, CORE.x, CORE.y, 760 + 700 * flash, '#d18f2c', 0.55 * Math.min(1.7, power), { grain: 0.6 });
  if (gather < 1) for (const { draw } of things) draw();
  if (flash > 0.02) halo(ctx, CORE.x, CORE.y, 500 + 900 * (1 - flash), GOLD.core, 0.5 * flash, { grain: 0.2 });
}
/** One particle, lit by the light in the middle */
function ballOf(ctx, { i, x, y, z }, power) {
  const r = CORE.ball * (1 + 0.16 * z);
  const length = Math.hypot(CORE.x - x, CORE.y - y) || 1;
  const [dx, dy] = [(CORE.x - x) / length, (CORE.y - y) / length];
  const [base, lit, shade] = i % 2 ? ['#6d5fc0', '#ffe9b4', '#231a5e'] : ['#cfc7ee', '#fff6da', '#5b4f9c'];
  const front = clamp(0.5 + 0.7 * z);
  form(ctx, (c) => c.arc(x, y, r, 0, 7), base,
    orb(x + dx * r * 0.5 - 0.1 * r, y + dy * r * 0.5 - 0.2 * r, 1.05 * r, lit, 0.75 - 0.35 * front),
    sh(x - dx * r * 1.05, y - dy * r * 1.05, x + dx * r * 0.35, y + dy * r * 0.35, shade, 0.95),
    sh(x + dx * r, y + dy * r, x + dx * r * 0.45, y + dy * r * 0.45, GOLD.light, Math.min(1, 0.75 * power)));
}
/** A rubber band round two of them: two glowing strands. tight 0..1 */
function band(ctx, a, b, t, power, tight) {
  const length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const [nx, ny] = [-(b.y - a.y) / length, (b.x - a.x) / length];
  const wide = CORE.ball * mix(0.46, 0.3, tight);
  const thin = clamp((CORE.r * 1.05) / length) ** 0.75;
  const hum = tight > 0.15 ? 9 * tight * Math.sin(t * 57 + a.i) : 0;
  const path = new Path2DStrands(ctx, [[a.x + nx * wide, a.y + ny * wide], [b.x + nx * wide, b.y + ny * wide]], [[a.x - nx * wide, a.y - ny * wide], [b.x - nx * wide, b.y - ny * wide]], [nx * hum, ny * hum]);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.globalCompositeOperation = 'screen';
  path.stroke(34, rgba('#e0902a', 0.17 * Math.min(1.8, power)));
  path.stroke(18, rgba('#f0ab38', 0.3 * Math.min(1.6, power)));
  ctx.globalCompositeOperation = 'source-over';
  path.stroke(8 * thin + 1.5, mixHex(GOLD.base, GOLD.light, tight));
  path.stroke(3.6 * thin + 1, GOLD.core);
  ctx.restore();
}
/** Two curved strands that are stroked together */
class Path2DStrands {
  constructor(ctx, one, two, [hx, hy]) {
    this.ctx = ctx;
    this.strands = [one, two].map(([[x0, y0], [x1, y1]], k) => [x0, y0, (x0 + x1) / 2 + hx * (k ? -1 : 1), (y0 + y1) / 2 + hy * (k ? -1 : 1), x1, y1]);
  }

  stroke(width, colour) {
    this.ctx.lineWidth = width;
    this.ctx.strokeStyle = colour;
    this.ctx.beginPath();
    for (const [x0, y0, mx, my, x1, y1] of this.strands) {
      this.ctx.moveTo(x0, y0);
      this.ctx.quadraticCurveTo(mx, my, x1, y1);
    }
    this.ctx.stroke();
  }
}

/** Countless other cores, far away and out of focus. bright = as they look when the light goes through them */
const farCores = (bright) => soft(`far cores ${bright}`, 2400, 1500, (c) => {
  const random = prng(64);
  for (let i = 0; i < 74; i++) {
    const [x, y, r] = [mix(150, 2250, random()), mix(150, 1350, random()), mix(13, 40, random() ** 2)]; // none on the edge, the pictures lie side by side
    halo(c, x, y, 3.4 * r, bright ? '#f0ab38' : '#6a4a9a', bright ? 0.9 : 0.5, { grain: 0 });
    for (const [dx, dy] of circlePts(0, 0, 0.62 * r, 6)) form(c, (q) => q.arc(x + dx, y + dy, 0.4 * r, 0, 7), bright ? '#ffe4a0' : '#6353a6');
    form(c, (q) => q.arc(x, y, 0.42 * r, 0, 7), bright ? '#fffbe0' : '#b98f5c');
  }
}, 7, 2);
/** Three pictures wide and high, painted at half its size */
const deepViolet = () => memo('in the light', () => plate(1.5 * W, 1.5 * H, (x, y) => clamp(1.05 - Math.hypot((2 * x - W - CORE.x) / 1350, (2 * y - H - CORE.y) / 900)), [[0, '#0d0824'], [0.4, '#1d1040'], [0.75, '#3d1d4e'], [1, '#7a3f45']], { grain: 0.4 }));
/** Everything round the core. wide = also far outside of the picture */
function inTheLight(ctx, t, s, wide = false) {
  const back = s.w('together') + 0.19;
  if (wide) {
    ctx.fillStyle = '#0d0824';
    ctx.fillRect(-4 * W, -4 * H, 9 * W, 9 * H);
  }
  ctx.drawImage(deepViolet(), -W, -H, 3 * W, 3 * H);
  const drift = 9 * (t - s.a);
  const tiles = wide ? [-2, -1, 0, 1, 2] : [0];
  const cores = (bright) => {
    for (const i of tiles) for (const j of tiles) ctx.drawImage(farCores(bright), -240 - drift + 2400 * i, -210 + 1500 * j, 2400, 1500);
  };
  cores(false);
  const wave = lin(back, back + 0.55, t);
  if (wave > 0) { // the flash runs through all of them
    ctx.save();
    ctx.beginPath();
    ctx.arc(CORE.x, CORE.y, 60 + 1800 * wave * (0.45 + 3.5 * wave), 0, 7);
    ctx.clip();
    ctx.globalAlpha *= s2(lin(0, 0.34, wave)) * mix(1, 0.62, lin(back + 0.4, back + 1.2, t));
    cores(true);
    ctx.restore();
  }
}

/** The sleeve that we look out of: a ring of yellow cloth with folds. Its hole is 1560 × 900 round the middle (1400, 920) */
const HOLE = [780, 450];
const sleeveRing = () => art('sleeve ring', 2800, 1840, (c) => {
  c.translate(1400, 920);
  const random = prng(5);
  const rim = Array.from({ length: 40 }, (_, i) => {
    const angle = (i / 40) * 2 * Math.PI;
    const wave = 1 + 0.035 * Math.sin(5 * angle + 1) + 0.025 * Math.sin(9 * angle);
    return [HOLE[0] * wave * Math.cos(angle), HOLE[1] * wave * Math.sin(angle)];
  });
  const cloth = (q) => {
    q.ellipse(0, 0, 1390, 910, 0, 0, 7);
    blob(q, rim.toReversed(), { k: 0.4 });
  };
  form(c, cloth, '#c07a1c', (q) => {
    for (let i = 0; i < 40; i += 1) { // folds run outwards from the rim
      const [ax, ay] = rim[i];
      const [bx, by] = rim[(i + 1) % 40];
      const out = 2.1 + 0.5 * random();
      if (i % 2) form(q, [[ax, ay], [bx, by], [bx * out, by * out], [ax * out, ay * out]], null, sh(ax * 1.3, ay * 1.3, bx * 1.3, by * 1.3, i % 4 === 1 ? '#6d3a0c' : '#8f5313', 0.85));
    }
  });
  c.save();
  c.beginPath();
  cloth(c);
  c.clip('evenodd');
  for (const [k, colour, a] of [[1.62, '#3a1c0a', 0.3], [1.5, '#3a1c0a', 0.3], [1.38, '#4a250c', 0.3]]) {
    c.fillStyle = rgba(colour, a);
    c.beginPath();
    c.rect(-1400, -920, 2800, 1840);
    blob(c, rim.map(([x, y]) => [x * k, y * k]).toReversed(), { k: 0.4 });
    c.fill('evenodd');
  }
  c.restore();
  for (const [wide, colour] of [[60, 'rgba(255,196,84,.2)'], [30, 'rgba(255,206,100,.28)'], [7, '#ffdc8c']]) {
    c.lineWidth = wide;
    c.strokeStyle = colour;
    c.beginPath();
    blob(c, rim, { k: 0.4 });
    c.stroke();
  }
  // the label that is sewn into every sleeve
  c.translate(-596, -404);
  c.rotate(-0.3);
  form(c, [[-222, -48], [222, -48], [222, 48], [-222, 48]], '#efe3c8', sh(0, -52, 0, 40, '#fff8e4', 0.9), sh(230, 50, 0, 0, '#a98a62', 0.8));
  c.setLineDash([11, 8]);
  c.lineWidth = 3;
  c.strokeStyle = '#a0692a';
  c.strokeRect(-213, -39, 426, 78);
  c.setLineDash([]);
  type(c, 'CORE OF AN ATOM', 2, 12, { size: 33, font: 'sans', weight: 700, sp: 5, color: '#5a2c10', align: 'center' });
}, 1);
function sceneCore(ctx, t, s, { cloth = 1 } = {}) {
  inTheLight(ctx, t, s);
  atomCore(ctx, t, s);
  if (cloth) ctx.drawImage(sleeveRing(), W / 2 - 1400, H / 2 - 920 + 6 * osc(t, 1, 0, 1.2));
}

/** 3.07 → 3.08: the camera flies into the open sleeve */
const intoTheSleeve = (next) => ({
  k: 'fn',
  lead: 0.42,
  dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    const S = bathCamera(t, s);
    const k = S.k(COAT_Z) / 1000;
    const [bx, by] = S.pt(0, TOP, COAT_Z);
    const cuff = [bx + (172 + 158) * k, by + (-812 + 392) * k];
    const e = s2(u) ** 1.5;
    const from = [(68 * k) / HOLE[0], (28 * k) / HOLE[1]];
    const wide = Math.exp(mix(Math.log(from[0]), 0, e));
    const tall = Math.exp(mix(Math.log(from[1]), 0, e));
    const zoom = wide / from[0];
    const at = [mix(cuff[0], W / 2, s2(lin(0, 0.8, u))), mix(cuff[1], H / 2, s2(lin(0, 0.8, u)))];
    const lean = -0.3 * (1 - e);
    if (wide < 0.92) scaled(ctx, at[0], at[1], zoom, (c) => {
      c.translate(-cuff[0], -cuff[1]);
      before(c);
    });
    const ringAt = (c) => {
      c.translate(at[0], at[1] + 6 * osc(t, 1, 0, 1.2) * e);
      c.rotate(lean);
      c.scale(wide, tall);
    };
    ctx.save();
    ctx.save();
    ringAt(ctx);
    ctx.beginPath();
    ctx.ellipse(0, 0, HOLE[0] * 1.03, HOLE[1] * 1.03, 0, 0, 7);
    ctx.restore();
    ctx.clip();
    const inside = my.sheet(0, (c) => sceneCore(c, t, next, { cloth: 0 }));
    ctx.globalAlpha *= lin(0, 0.14, u);
    ctx.translate(...at);
    ctx.scale(mix(1.6 * wide, 1, e), mix(1.6 * wide, 1, e));
    ctx.drawImage(inside, -W / 2, -H / 2);
    ctx.restore();
    halo(ctx, at[0], at[1], 1200 * wide + 60, GOLD.light, 0.9 * (1 - e) ** 1.4 * lin(0, 0.14, u), { flat: tall / wide, grain: 0.3 });
    ctx.save();
    ctx.globalAlpha *= s2(lin(0.1, 0.34, u));
    ringAt(ctx);
    ctx.beginPath(); // at first only the seam of the cuff, at last the whole cloth round the picture
    ctx.ellipse(0, 0, HOLE[0] * mix(1.13, 2, e ** 2), HOLE[1] * mix(1.13, 2, e ** 2), 0, 0, 7);
    ctx.clip();
    ctx.drawImage(sleeveRing(), -1400, -920);
    ctx.restore();
  },
});

// ═══ 3.09 · the hand in front of the bathroom window ═══
const CLEAR = { ...WHO.you.look, skin: ['#a8571f', '#ffd98c', '#4a1c10'] };
const FINGERS = ['thumb', 'index', 'middle', 'ring', 'little'];
const brush = makeThing({ long: 1000, hold: [-250, 0], middle: [0, 0] }, (c, { tilt, turn, light, shade }) => {
  const view = space({ tilt, turn });
  const bristles = [[318, -30], [330, -112], [470, -112], [482, -30]].map(([x, y]) => view.at(x, y, 0).slice(0, 2));
  form(c, bristles, '#e9f1fb', sh(bristles[1][0], bristles[1][1], bristles[0][0], bristles[0][1], '#ffffff', 0.8), sh(bristles[3][0], bristles[3][1], bristles[0][0], bristles[0][1], '#7fa3d8', 0.8));
  return turnedBody(c, view, [[-500, 24], [-470, 30], [-120, 32], [120, 22], [260, 17], [320, 30], [490, 30], [506, 16]], { colours: ['#3f86c8', '#d3f0ff', '#17386f'], light, shade });
});
/** Where the hand is and what it does at time t, as numbers for hand(), handAt() and handPath() */
export function handNow(t, s) {
  const [lift, turn, look] = [s.w('lift') - 0.1, s.w('hand') + 0.75, s.w('lifting') - 0.42];
  const up = s2(lin(lift, lift + 1.0, t));
  const over = s2(lin(turn, turn + 0.75, t));
  const opened = bk(lin(look, look + 0.5, t), 0.8);
  return {
    x: 900 + 26 * Math.sin(t * 0.9), y: mix(780, 552, up) + 5 * osc(t, 1, 1, 1.3), size: 620, opened,
    options: { pose: mixPose(POSE.grip, POSE.spread, clamp(opened, 0, 1.06)), yaw: mix(150, 8, over), pitch: mix(0, 6, over), roll: mix(12, 2, over) + 2.4 * osc(t, 1, 0, 1), side: 'right', t, l: 0.9, r: 0.9, top: 1, under: 0.1, shade: 0.9 },
  };
}
/** Golden bands inside a hand, along its bones, clipped to its outline */
function bandsInside(ctx, t, x, y, size, options, power) {
  const at = handAt(x, y, size, options);
  ctx.save();
  clipTo(ctx, handPath(x, y, size, options));
  ctx.fillStyle = 'rgba(70,22,14,.34)';
  ctx.fillRect(x - 1.4 * size, y - 1.4 * size, 2.8 * size, 2.8 * size);
  halo(ctx, at.palm[0], at.palm[1] + 0.1 * size, 0.62 * size, '#e08a24', 0.75, { grain: 0.6 });
  const strands = FINGERS.flatMap((name, f) => {
    const [tip, knuckle] = [at[name], at.knuckles[name]];
    const away = [tip[0] - knuckle[0], tip[1] - knuckle[1]];
    const length = Math.hypot(...away) || 1;
    const across = [-away[1] / length, away[0] / length];
    return [-1, 0, 1].map((k) => {
      const root = [at.wrist[0] + (f - 2) * 0.035 * size + k * 0.03 * size, at.wrist[1] + 0.015 * size];
      const start = [mix(root[0], knuckle[0], 0.55) + k * 0.03 * size, mix(root[1], knuckle[1], 0.55)];
      return spline([root, start, knuckle, [mix(knuckle[0], tip[0], 0.5), mix(knuckle[1], tip[1], 0.5)], tip], 40).map(([px, py], i) => {
        const u = i / 40;
        const weave = 0.036 * size * (1 - 0.45 * u) * Math.sin(u * 13 + k * 2.1 + f + t * 1.6);
        return [px + across[0] * weave, py + across[1] * weave];
      });
    });
  });
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const stroke = (wide, colour, op) => {
    ctx.globalCompositeOperation = op;
    ctx.lineWidth = wide * (size / 640);
    ctx.strokeStyle = colour;
    ctx.beginPath();
    for (const points of strands) points.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
    ctx.stroke();
  };
  stroke(30, rgba('#e0902a', 0.2 * power), 'screen');
  stroke(16, rgba('#f0ab38', 0.34 * power), 'screen');
  stroke(6.5, GOLD.base, 'source-over');
  stroke(2.8, GOLD.core, 'source-over');
  const run = (t * 0.62) % 1; // light runs along them
  ctx.globalCompositeOperation = 'screen';
  for (const [i, points] of strands.entries()) {
    const [px, py] = points[Math.floor(((run + i * 0.21) % 1) * 40)];
    halo(ctx, px, py, 0.07 * size, GOLD.light, 0.8 * power, { grain: 0 });
  }
  ctx.restore();
}

/** Dusk behind the panes: the evening in which the house of the next row stands */
const outside = () => soft('dusk outside', 1240, 860, (c) => {
  form(c, [[0, 0], [1240, 0], [1240, 860], [0, 860]], '#4a3f82', sh(0, 860, 0, 260, '#f0a184', 1), sh(1240, 0, 600, 420, '#1d2358', 0.95), sh(0, 0, 0, 380, '#252a66', 0.8));
  halo(c, 330, 640, 460, '#ffcf96', 0.95, { grain: 0 });
  form(c, [[0, 700], [130, 620], [250, 700], [330, 700], [330, 640], [470, 560], [620, 660], [700, 660], [860, 540], [1040, 660], [1240, 600], [1240, 860], [0, 860]], '#2c2a62', sh(250, 560, 420, 760, '#a9637a', 0.6));
  for (const [x, y] of [[92, 700], [430, 660], [510, 690], [820, 640], [904, 660], [1130, 690]]) form(c, my.box(x, y, 24, 32), '#ffc27a');
  form(c, limb([[1060, 860], [1050, 620], [1090, 380], [1070, 200]], [26, 18, 10, 4]), '#1b1d4a');
  for (const [x, y] of [[1180, 300], [960, 330], [1190, 460], [940, 480], [1010, 210], [1140, 190]]) form(c, limb([[1066, y + 180], [mix(1066, x, 0.6), y + 70], [x, y]], [9, 6, 2]), '#1b1d4a');
}, 9, 2);
/** The low sun comes in through the left panes and lies on the tiles beside the window */
export const windowGlow = (ctx) => halo(ctx, 640, 640, 760, '#ffb27a', 0.3, { grain: 0.5 });
/** What stands on the sill, dark against the evening: a glass, a plant, a bottle */
function onTheSill(c) {
  for (let i = 0; i < 9; i++) {
    const angle = -Math.PI / 2 + (i - 4) * 0.3;
    const long = 230 + 60 * Math.sin(i * 2.4);
    form(c, limb([[1500, 860], [1500 + 0.5 * long * Math.cos(angle), 850 + 0.62 * long * Math.sin(angle)], [1500 + long * Math.cos(angle), 850 + long * Math.sin(angle) + 34]], [7, 19, 3], 20), '#123238', sh(1500 - long, 700, 1500, 760, '#e08c70', 0.6));
  }
  form(c, [[1432, 850], [1568, 850], [1548, 966], [1452, 966]], '#5a3a52', sh(1420, 0, 1500, 0, '#ffb98a', 0.9), sh(1580, 0, 1500, 0, '#1c1c40', 0.8));
  form(c, [[300, 826], [398, 826], [388, 962], [310, 962]], 'rgba(120,170,176,.4)', sh(296, 0, 350, 0, '#ffc59a', 0.8));
  form(c, limb([[352, 950], [372, 800], [410, 690]], [8, 8, 9], 16), '#d9a08c', sh(360, 0, 392, 0, '#ffe0b8', 0.8));
}
export const bathroomWindow = () => art('bathroom window', W + 120, H + 120, (c) => {
  c.translate(60, 60);
  form(c, [[-60, -60], [W + 60, -60], [W + 60, H + 60], [-60, H + 60]], '#23525a', sh(-60, 0, 380, 260, '#0d2432', 0.95), sh(W + 60, 900, 1400, 460, '#0d2432', 0.95), orb(1500, 960, 620, '#8f6a5e', 0.55));
  c.strokeStyle = 'rgba(8,26,38,.55)';
  c.lineWidth = 4;
  c.beginPath();
  for (let i = 0; i < 16; i++) {
    c.moveTo(-60, i * 84 - 20);
    c.lineTo(W + 60, i * 84 - 20);
    for (let j = 0; j < 14; j++) {
      c.moveTo(j * 168 + (i % 2) * 84 - 60, i * 84 - 20);
      c.lineTo(j * 168 + (i % 2) * 84 - 60, i * 84 + 64);
    }
  }
  c.stroke();
  const frame = [330, 6, 1260, 880];
  c.fillStyle = '#0d2836';
  c.fillRect(frame[0] - 14, frame[1] - 14, frame[2] + 40, frame[3] + 40);
  form(c, rrPts(...frame, 14), '#5a6f80', sh(330, 890, 760, 560, '#e9b49a', 0.8), sh(1600, 0, 1100, 460, '#1c3347', 0.95));
  c.save();
  c.beginPath();
  for (const x of [374, 976]) for (const [y, h] of [[50, 368], [462, 380]]) c.rect(x, y, 568, h);
  c.clip();
  c.drawImage(outside(), 340, 20, 1240, 860);
  c.restore();
  for (const x of [374, 976]) for (const [y, h] of [[50, 368], [462, 380]]) {
    c.fillStyle = 'rgba(12,30,48,.55)';
    c.fillRect(x, y, 568, 9);
    c.fillRect(x, y, 9, h);
  }
  form(c, [[250, 880], [1670, 880], [1710, 960], [210, 960]], '#6f7f8a', sh(300, 870, 800, 990, '#ffc8a0', 0.9), sh(1720, 960, 1000, 900, '#22405a', 0.9));
  for (const x of [330, 930, 1560]) form(c, [[x, 882], [x + 44, 882], [x + 150, 959], [x + 96, 959]], 'rgba(14,36,52,.6)'); // the bars of the window throw their shadows on the sill
  form(c, [[210, 960], [1710, 960], [1700, 990], [220, 990]], '#123040');
  onTheSill(c);
}, 1);
/** low = px the hand has sunk, bare = without the window behind it */
export function sceneHand(ctx, t, s, { low = 0, bare = false } = {}) {
  if (!bare) {
    ctx.drawImage(bathroomWindow(), -60, -60);
    windowGlow(ctx);
  }
  const now = handNow(t, s);
  glassHand(ctx, t, s, 1, { ...now, y: now.y + low });
}
function glassHand(ctx, t, s, power, now = handNow(t, s)) {
  const { x, y, size, options, opened } = now;
  const falling = drop(t, { from: s.w('lifting') - 0.36 });
  if (opened > 0.02 && falling < 900) { // it falls while we marvel at the hand
    const { grip } = handAt(x, y, size, { ...options, pose: POSE.grip });
    const roll = (grip.angle * 180) / Math.PI + 0.05 * falling; // handAt counts in radians, a thing in degrees
    const out = 0.25 * size * Math.cos((grip.tilt * Math.PI) / 180); // from the hand to the middle of the brush, as we see it
    const along = [Math.cos((roll * Math.PI) / 180), Math.sin((roll * Math.PI) / 180)];
    brush(ctx, grip.x + out * along[0], grip.y + falling + out * along[1], size, { roll, tilt: grip.tilt, turn: grip.turn, l: 0.9, r: 0.9, top: 1 });
  }
  hand(ctx, x, y, size, { ...options, look: CLEAR, holds: opened > 0.02 ? null : brush.held({ at: [-250, 0] }) });
  bandsInside(ctx, t, x, y, size, options, power);
}

/** 3.08 → 3.09: the camera leaves the core. All of it was inside our hand */
const outOfTheHand = (next) => ({
  k: 'fn',
  lead: 0.5,
  dur: 1.1,
  fn(ctx, u, before, after, t, s) {
    const e = s2(u);
    const last = handNow(t, next);
    const { s: size, x, y } = zoomTo({ s: 7600, x: 960, y: 540 }, { s: last.size, x: last.x, y: last.y }, e);
    const now = { ...last, x, y, size };
    if (size < 6200) {
      const far = 1 + 0.3 * (1 - e);
      scaled(ctx, W / 2, H / 2, far, (c) => {
        c.translate(-W / 2, -H / 2);
        c.drawImage(bathroomWindow(), -60, -60);
      });
      windowGlow(ctx);
      if (size < 3400) glassHand(ctx, t, next, 1, now);
    }
    const inside = 1 - s2(lin(0.5, 0.97, u));
    if (inside <= 0) return;
    const world = my.sheet(2, (c) => {
      const share = size / 7600;
      c.translate(x, y);
      c.scale(share, share);
      c.translate(-W / 2, -H / 2);
      inTheLight(c, t, s, true);
      atomCore(c, t, s);
      const wide = 1 + 1.6 * s2(lin(0, 0.4, u));
      if (wide > 2.5) return;
      c.translate(W / 2, H / 2 + 6 * osc(t, 1, 0, 1.2));
      c.scale(wide, wide);
      c.drawImage(sleeveRing(), -1400, -920);
    });
    const outline = handPath(x, y, size, now.options);
    ctx.save();
    ctx.globalAlpha *= inside;
    clipTo(ctx, (c) => {
      outline(c);
      c.moveTo(x + 0.05 * size, y - 0.09 * size);
      c.arc(x - 0.1 * size, y - 0.09 * size, 0.15 * size, 0, 7); // no peephole between the thumb and the palm
    });
    ctx.drawImage(world, 0, 0);
    ctx.restore();
  },
});

/** out = the way on to the house, from s3_house.mjs */
export const forceShots = (out) => [
  { id: '3.06', draw: sceneScale, out: (next) => intoTheSleeve(next.s) },
  { id: '3.08', draw: sceneCore, out: (next) => outOfTheHand(next.s) },
  { id: '3.09', draw: (ctx, t, s) => sceneHand(ctx, t, s), out: (next) => out(next.s) },
];
