// Place four, rows 3.36 and 3.37: a living room in Michigan. Her words stand in it like heavy furniture up to the ceiling, and all of them want through one narrow door.
// The only light comes in through that door, so every word throws its shadow at us. Then we look over the back of her chair down to the blanket on her knees.
import {
  art, blob, c3i, canvas, clamp, form, H, halo, kf, lin, memo, mix, mixHex, personF, prng, rrPts, s2, sh, type, W, widthOf, xo,
} from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { WHO } from './look.mjs';
import * as my from './s3_parts.mjs';
import { sceneWind } from './s3_wind.mjs';

/** When something is said after the start of a row, no matter which shot asks: w = the phrase begins, we = it ends */
export const heardFrom = (s, row) => ({ w: (phrase) => s.T.G(phrase, 0, s.r(row) - 0.35), we: (phrase) => s.T.GE(phrase, 0, s.r(row) - 0.35) });
const when = (s) => memo('moments of Mary', () => {
  const { w, we } = heardFrom(s, '3.36');
  return {
    a: s.r('3.36'), michigan: w('Michigan'), every: w('every word'), hardly: w('hardly'), get: w('get one'), out: we('get one out'), b: s.r('3.37'), name: w('Mary'), four: w('number four'), c: s.r('3.38'),
  };
});

// ── words that weigh something ──
const CAP = 0.7; // height of a capital in this typeface, in em
const FRONT = 300; // size of the type on the sprite
/** The front of a word. The light comes from behind, so it lies in the shade: a glow at the top, dark at the foot */
const front = (text, colours) => {
  const wide = widthOf(my.IDLE, text, { size: FRONT });
  return art(`front of ${text} ${colours[0]}`, wide + 20, FRONT, (c) => {
    type(c, text, 10, FRONT * 0.86, { size: FRONT, color: colours[0] });
    c.globalCompositeOperation = 'source-atop';
    sh(0, FRONT * 0.05, 0, FRONT * 0.6, colours[1], 0.75)(c);
    sh(0, FRONT * 0.95, 0, FRONT * 0.4, colours[2], 0.9)(c);
  });
};
const WINE = ['#5c2742', '#9a4b61', '#2a1026'];
const ROSE = ['#e8a48e', '#994a5c', '#411733'];
/**
 * A word as a solid body that faces us. near, far = [x, y, wide, tall] of its front and of its back on screen: x = its middle, y = its foot
 * lit 0..1 = how much of the light behind it reaches its sides
 */
function solid(ctx, text, near, far, { lit = 1, colours = WINE, sides = ROSE, a = 1 } = {}) {
  const em = widthOf(ctx, text, { size: 1 });
  const travel = Math.max(Math.abs(near[0] - far[0]) + Math.abs(near[2] - far[2]) / 2, Math.abs(near[1] - far[1]), Math.abs(near[1] - near[3] - far[1] + far[3]));
  const layers = clamp(Math.ceil(travel / 2.2), 3, 60);
  const at = (u, draw) => {
    const [x, y, wide, tall] = near.map((v, k) => mix(far[k], v, u));
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(wide / em, tall / CAP);
    draw();
    ctx.restore();
  };
  ctx.save();
  ctx.globalAlpha *= a;
  for (let i = 0; i < layers; i++) {
    const u = i / layers;
    const step = Math.round(u * 8) / 8;
    const colour = mixHex(mixHex(sides[0], sides[1], clamp(step * 2)), sides[2], clamp(step * 2 - 1));
    at(u, () => {
      ctx.scale(0.01, 0.01);
      type(ctx, text, 0, 0, { size: 100, align: 'center', color: mixHex(colours[2], colour, lit) });
    });
  }
  at(1, () => {
    ctx.scale(1 / FRONT, 1 / FRONT);
    ctx.drawImage(front(text, colours), -(em * FRONT) / 2 - 10, -FRONT * 0.86, em * FRONT + 20, FRONT);
  });
  ctx.restore();
}

// ── the room, in metres ──
const ROOM = { x: 3.1, high: 2.72, back: 5.2, door: 0.36, lintel: 2.06 };
const LAMP = [0, 1.7, 7.2]; // where the light behind the door seems to come from
const PLUM = ['#5b3a78', '#c29ad2', '#26153f'];
const CLAY = ['#a9563f', '#ffc188', '#4d1d2c'];
const MOSS = ['#2c655c', '#a6d3a4', '#123439'];
const BERRY = ['#93344f', '#f09a86', '#3a1130'];
/**
 * [word, x of its middle, y of its foot, z of its front, how wide, how tall, how deep, its colours]. From the back to the front.
 * Few and big, none in front of another one, all of them above the subtitles
 */
const FURNITURE = [
  ['COFFEE', 1.56, 1.8, 4.05, 1.9, 0.62, 0.4, CLAY], ['GARDEN', 1.56, 0.86, 3.95, 2.0, 0.9, 0.42, MOSS],
  ['LISTEN', -1.8, 1.9, 3.75, 2.0, 0.66, 0.4, PLUM], ['SUNDAY', -1.84, 1.05, 3.65, 2.2, 0.82, 0.44, CLAY], ['HOME', -1.86, 0, 3.55, 2.35, 1.02, 0.5, BERRY],
];
const HOME = FURNITURE.at(-1);
/** The sideboard the words on the right stand on: x from, to · height · z from, to */
const BOARD = { x: [0.52, 2.62], high: 0.86, z: [3.9, 4.45] };
function sideboard(ctx, cam) {
  const { x: [x0, x1], high, z: [z0, z1] } = BOARD;
  cam.face(ctx, [[x0, 0, z0], [x0, high, z0], [x0, high, z1], [x0, 0, z1]], '#c06a5e', sh(0, 900, 0, 500, '#5a2138', 0.8)); // the side that looks at the door
  const [left, top, k] = cam.put([x0, high, z0]);
  const [right, foot] = cam.put([x1, 0.08, z0]);
  cam.face(ctx, [[x0, 0.08, z0], [x1, 0.08, z0], [x1, high, z0], [x0, high, z0]], '#4a1c38', sh(left - 20, 0, left + 260, 0, '#a84f5a', 0.7), sh(0, foot + 30, 0, foot - 150, '#1c0819', 0.8));
  ctx.strokeStyle = 'rgba(255,190,150,.32)';
  ctx.lineWidth = 4;
  for (let i = 0; i < 2; i++) ctx.strokeRect(left + 0.07 * k + (i * (right - left)) / 2, top + 0.1 * k, (right - left) / 2 - 0.14 * k, foot - top - 0.18 * k);
  cam.face(ctx, [[x0 - 0.03, high, z0 - 0.03], [x1 + 0.03, high, z0 - 0.03], [x1, high, z1], [x0 - 0.03, high, z1]], '#e0958a');
}

const cameraAt = (t, m) => {
  const go = s2(lin(m.a - 0.6, m.b + 0.6, t));
  return my.camera({ at: [mix(0.34, 0.2, go), mix(1.62, 1.5, go), mix(-2.1, -1.35, go)], yaw: mix(0.03, -0.01, go), pitch: 0.06, f: 1240, cy: 560 });
};
const onScreen = (cam, [, x, y, z, wide, tall]) => {
  const [px, py, k] = cam.put([x, y, z]);
  return [px, py, wide * k, tall * k];
};
/** All of them push towards the door while she means every word, one after the other */
const pushed = (t, m, i) => {
  const u = t - m.every - 0.09 * i;
  return u <= 0 ? 0 : 0.34 * xo(lin(0, 0.7, u)) * (1 + 0.07 * Math.sin(u * 9) * Math.max(0, 1 - u / 1.6));
};

const floorboards = () => art('boards of her room', 1240, 1600, (c) => {
  const random = prng(336);
  form(c, my.box(0, 0, 1240, 1600), '#4a1d33');
  for (let i = 0; i < 16; i++) {
    const tone = random();
    form(c, my.box(i * 78, 0, 74, 1600), mixHex('#4a1d33', '#6a2d42', tone));
  }
});
function shell(ctx, cam) {
  const { x, high, back, door, lintel } = ROOM;
  const near = -3;
  const [cx, cy] = cam.put([0, 1.3, back]);
  ctx.fillStyle = '#1d0a1c';
  ctx.fillRect(0, 0, W, H);
  // outside: so bright that you see little more than a path and a lawn
  const [dx0, dy0] = cam.put([-1.4, 2.6, back + 0.4]);
  const [dx1, dy1] = cam.put([1.4, 0, back + 0.4]);
  form(ctx, my.box(dx0, dy0, dx1 - dx0, dy1 - dy0 + 60), '#ffe6c4', sh(0, dy0, 0, mix(dy0, dy1, 0.6), '#fff8ea', 1));
  cam.face(ctx, [[-3, 0, back], [3, 0, back], [3, 0, 30], [-3, 0, 30]], '#e9c894', sh(0, dy1 + 20, 0, dy1 - 60, '#fff2d2', 0.8));
  // the wall with the door in it
  const wall = (points) => cam.face(ctx, points, '#4d1c35', sh(cx + 420, cy - 380, cx, cy, '#8a3e50', 0.35), sh(cx - 420, cy - 380, cx, cy, '#8a3e50', 0.35));
  wall([[-x, 0, back], [-door, 0, back], [-door, high, back], [-x, high, back]]);
  wall([[door, 0, back], [x, 0, back], [x, high, back], [door, high, back]]);
  wall([[-door - 0.02, lintel, back], [door + 0.02, lintel, back], [door + 0.02, high, back], [-door - 0.02, high, back]]);
  for (const side of [-1, 1]) { // the reveal catches the light, and the frame round it
    cam.face(ctx, [[side * door, 0, back], [side * door, lintel, back], [side * door, lintel, back + 0.22], [side * door, 0, back + 0.22]], '#ffc9a0');
    cam.face(ctx, [[side * door, 0, back], [side * (door + 0.09), 0, back], [side * (door + 0.09), lintel + 0.09, back], [side * door, lintel, back]], '#b5606a', sh(cx + side * 70, 0, cx + side * 30, 0, '#ffd9b4', 0.7));
  }
  cam.face(ctx, [[-door - 0.09, lintel + 0.09, back], [door + 0.09, lintel + 0.09, back], [door, lintel, back], [-door, lintel, back]], '#b5606a');
  // floor, ceiling, side walls: bright only next to the door
  const light = (alpha, reach = 620) => (c) => {
    const glow = c.createRadialGradient(cx, cy + 150, 20, cx, cy + 150, reach);
    glow.addColorStop(0, `rgba(255,176,134,${alpha})`);
    glow.addColorStop(0.45, `rgba(214,110,104,${alpha * 0.45})`);
    glow.addColorStop(1, 'rgba(160,70,90,0)');
    c.fillStyle = glow;
    c.fillRect(-W, -H, 3 * W, 3 * H);
  };
  cam.face(ctx, [[-x, high, near], [x, high, near], [x, high, back], [-x, high, back]], '#2f1025', light(0.42));
  for (const side of [-1, 1]) cam.face(ctx, [[side * x, 0, near], [side * x, high, near], [side * x, high, back], [side * x, 0, back]], '#3a142b', light(0.5));
  cam.face(ctx, [[-x, 0, near], [x, 0, near], [x, 0, back], [-x, 0, back]], '#451a30', light(0.75, 900));
  for (let i = -7; i <= 7; i++) cam.face(ctx, [[i * 0.4, 0.004, near], [i * 0.4 + 0.018, 0.004, near], [i * 0.4 + 0.018, 0.004, back], [i * 0.4, 0.004, back]], '#2a0e22');
  // the light on the floor: it leaves the door narrow and gets wide
  const spread = (z) => (door * (LAMP[2] - z)) / (LAMP[2] - back);
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const [, y0] = cam.put([0, 0, back]);
  const lane = ctx.createLinearGradient(0, y0, 0, H + 80);
  lane.addColorStop(0, 'rgba(255,224,186,.95)');
  lane.addColorStop(0.4, 'rgba(255,170,130,.55)');
  lane.addColorStop(1, 'rgba(226,120,110,.2)');
  cam.face(ctx, [[-spread(-1.6), 0.005, -1.6], [spread(-1.6), 0.005, -1.6], [door, 0.005, back], [-door, 0.005, back]], lane);
  ctx.restore();
}
/** The shadow of a word on the floor: from its foot away from the light. a = the width of its foot */
function wordShadow(ctx, cam, x, z, wide, tall, a = 1) {
  const share = tall < LAMP[1] - 0.2 ? Math.min(1.2, tall / (LAMP[1] - tall)) : 1.2;
  const away = (px, pz) => [px + (px - LAMP[0]) * share, 0.006, pz + (pz - LAMP[2]) * share];
  cam.face(ctx, [[x - wide / 2, 0.006, z], [x + wide / 2, 0.006, z], away(x + wide / 2, z), away(x - wide / 2, z)], `rgba(24,6,22,${(0.62 * a).toFixed(3)})`);
}

/** AND wants out. Seconds → where it stands, how wide it has made itself, how tall */
function squeezing(t, m) {
  const stuck = lin(m.hardly, m.hardly + 0.3, t);
  const z = kf(t, [[m.hardly - 0.75, 3.1], [m.hardly, 4.82, s2], [m.out - 0.34, 5.05, s2], [m.out + 0.16, 6.3, c3i], [m.b + 0.5, 14, xo]]);
  const squeezed = s2(lin(4.35, 4.85, z)) * (1 - xo(lin(5.4, 6.4, z)));
  const shake = stuck * (1 - lin(m.out - 0.3, m.out - 0.1, t)) * Math.sin(t * 27);
  return { z, wide: mix(1.12, 0.62, squeezed) * (1 + 0.02 * shake), tall: mix(0.82, 1.3, squeezed), x: 0.014 * shake, up: 0.16 * lin(5.4, 9, z) };
}
function and(ctx, cam, t, m) {
  const { z, wide, tall, x, up } = squeezing(t, m);
  const place = ['AND', x, up, z, wide, tall];
  const far = ['AND', x, up, z + 0.3, wide, tall];
  if (z <= ROOM.back) wordShadow(ctx, cam, x, z, wide, tall);
  solid(ctx, 'AND', onScreen(cam, place), onScreen(cam, far), { colours: z > ROOM.back + 0.3 ? ['#a8616c', '#d89a92', '#7a3b55'] : WINE });
}

/** Her armchair from behind, 860 × 900, and her in it. (430, 0) = the middle of its upper edge */
const chairBack = () => art('back of her chair', 860, 1000, (c) => {
  const outline = [[40, 1000], [20, 330], [44, 150], [150, 52], [430, 20], [710, 52], [816, 150], [840, 330], [820, 1000]];
  const curve = (q) => {
    q.moveTo(...outline[0]);
    q.lineTo(...outline[1]);
    q.bezierCurveTo(16, 130, 60, 60, 180, 44);
    q.quadraticCurveTo(430, 4, 680, 44);
    q.bezierCurveTo(800, 60, 844, 130, 840, 330);
    q.lineTo(820, 1000);
    q.closePath();
  };
  form(c, curve, '#3c1430', sh(20, 300, 190, 330, '#d77a72', 0.75), sh(430, 0, 430, 120, '#c8686c', 0.7), sh(860, 700, 520, 500, '#1a0818', 0.8));
  c.strokeStyle = 'rgba(255,190,150,.5)';
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(64, 990);
  c.lineTo(52, 330);
  c.bezierCurveTo(50, 150, 90, 92, 200, 78);
  c.quadraticCurveTo(430, 40, 660, 78);
  c.bezierCurveTo(770, 92, 810, 150, 808, 330);
  c.lineTo(796, 990);
  c.stroke();
}, 1.2);
/** Her grey hair from behind, soft waves down to the collar, the light of the door on the left. (0, 0) = the middle of her head, 200 px wide */
export const herHair = () => art('her hair from behind', 300, 330, (c) => {
  c.translate(150, 150);
  const hair = [[-6, -124], [-62, -108], [-98, -54], [-106, 8], [-120, 66], [-108, 108], [-74, 104], [-52, 122], [-18, 110], [14, 124], [48, 108], [82, 114], [112, 92], [108, 44], [104, -8], [94, -62], [56, -110]];
  form(c, (q) => blob(q, hair), '#75666f', sh(-124, 0, -34, 6, '#ffdcc4', 1), sh(0, -140, 0, -60, '#d8bcb8', 0.55), sh(130, 40, -20, 10, '#30202f', 0.85));
  c.lineCap = 'round';
  for (const [k, colour, wide] of [[-0.86, 'rgba(255,232,214,.75)', 4], [-0.62, 'rgba(255,226,206,.6)', 5], [-0.34, 'rgba(240,210,200,.45)', 5], [-0.08, 'rgba(60,42,58,.35)', 5], [0.22, 'rgba(50,34,50,.4)', 6], [0.52, 'rgba(44,28,46,.45)', 6], [0.8, 'rgba(190,150,160,.35)', 4]]) {
    c.strokeStyle = colour;
    c.lineWidth = wide;
    c.beginPath();
    c.moveTo(20 * k - 4, -112);
    c.bezierCurveTo(112 * k, -84, 96 * k, -10, 104 * k - 10, 34);
    c.bezierCurveTo(108 * k - 18, 60, 104 * k + 12, 78, 92 * k, 100);
    c.stroke();
  }
}, 1.6);
const CHAIR = { x: 1610, y: 690 };
function inHerChair(ctx, t, m) {
  const near = s2(lin(m.a - 0.6, m.b + 0.6, t));
  const tries = s2(lin(m.hardly - 0.2, m.get, t)) * (1 - s2(lin(m.out, m.out + 0.5, t))); // she bends towards the door
  ctx.save();
  ctx.translate(CHAIR.x, CHAIR.y);
  ctx.scale(1 + 0.07 * near, 1 + 0.07 * near);
  halo(ctx, -40, 420, 720, '#14051a', 0.75, { grain: 0.1, op: 'source-over' });
  // the arm of the chair, her sleeve and her hand on it
  form(ctx, rrPts(-520, 262, 250, 700, 70), '#4a1a38', sh(-520, 0, -430, 0, '#f0927e', 0.8), sh(0, 262, 0, 320, '#e88a80', 0.6));
  personF(ctx, -14 * tries, 830 - 6 * tries, 1330, { ...WHO.mary, t, sit: 1, back: 1, arms: 'none', turn: -0.35 - 0.1 * tries, nod: 0.12 + 0.1 * Math.sin(t * 0.9), away: 0.94, l: 1, r: 0.12, shade: 0.8 });
  const [hx, hy] = [2 - 14 * tries, -132 - 6 * tries + 1.4 * Math.sin(t * 1.85)];
  halo(ctx, hx - 40, hy, 190, '#ff9f86', 0.3, { grain: 0.4 });
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(-0.035 - 0.05 * tries + 0.012 * Math.sin(t * 0.8));
  ctx.drawImage(herHair(), -150, -150, 300, 330);
  ctx.restore();
  my.contact(ctx, -372, 318, 90, '#1a0616', 0.6, 0.3);
  hand(ctx, -372 - 10 * tries, 262, 260, { look: WHO.mary.look, pose: POSE.rest, yaw: 118, roll: -84, elbow: [-60, 330], t, l: 1, r: 0.05, top: 0.6, shade: 0.85 });
  ctx.drawImage(chairBack(), -430, -20, 860, 1000);
  ctx.restore();
}

export function sceneRoom(ctx, t, s, { without = null } = {}) {
  const m = when(s);
  const cam = cameraAt(t, m);
  shell(ctx, cam);
  const pieces = FURNITURE.map((piece, i) => {
    const [text, x, y, z, wide, tall, deep, colours] = piece;
    const go = pushed(t, m, (i * 3) % 5);
    return { text, x: x - 0.3 * go * Math.sign(x), y, z: z + 0.35 * go, wide, tall, deep, colours };
  });
  for (const { text, x, y, z, wide, tall } of pieces) if (y === 0 && text !== without) wordShadow(ctx, cam, x, z, wide, tall);
  wordShadow(ctx, cam, (BOARD.x[0] + BOARD.x[1]) / 2, BOARD.z[0], BOARD.x[1] - BOARD.x[0], BOARD.high);
  const goes = squeezing(t, m);
  if (goes.z > ROOM.back) { // once it is out, the wall stands in front of it, and its shadow pales on the floor
    const { back, door, lintel } = ROOM;
    const pale = 1 - lin(back, back + 1.6, goes.z);
    if (pale > 0) wordShadow(ctx, cam, goes.x, back, goes.wide, goes.tall, pale);
    ctx.save();
    ctx.beginPath();
    for (const [i, p] of [[-door, 0], [door, 0], [door, lintel], [-door, lintel]].entries()) ctx[i ? 'lineTo' : 'moveTo'](...cam.put([p[0], p[1], back]).slice(0, 2));
    ctx.clip();
    and(ctx, cam, t, m);
    ctx.restore();
  }
  sideboard(ctx, cam);
  for (const { text, x, y, z, wide, tall, deep, colours } of pieces) {
    if (text === without) continue;
    if (y > 0) { // what stands on another word presses its shadow on it
      const [px, py, k] = cam.put([x, y, z]);
      my.contact(ctx, px, py + 4, wide * 0.5 * k, '#1a0616', 0.5, 0.06);
    }
    solid(ctx, text, onScreen(cam, [text, x, y, z, wide, tall]), onScreen(cam, [text, x, y, z + deep, wide, tall]), { lit: 1, colours });
  }
  if (squeezing(t, m).z <= ROOM.back) and(ctx, cam, t, m);
  const [gx, gy] = cam.put([0, 1.15, ROOM.back]);
  halo(ctx, gx, gy, 640, '#ffb48c', 0.42 + 0.02 * Math.sin(t * 1.3), { grain: 0.45 });
  halo(ctx, gx, gy + 60, 210, '#fff1d8', 0.5, { grain: 0.2, flat: 1.6 });
  inHerChair(ctx, t, m);
  const shown = s2(lin(m.michigan - 0.12, m.michigan + 0.4, t));
  if (shown > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(1000, 0, W, 215);
    ctx.clip();
    type(ctx, 'MICHIGAN', 1850, 178 + 70 * (1 - shown), { size: 128, align: 'right', color: '#ffe6cf', a: shown });
    ctx.restore();
  }
}

// ── the blanket ──
const KNIT = { w: 2016, h: 1360, x: 24, y: 20, cols: 84, rows: 68 };
/** The two thighs under the wool: 0 between them … 1 on top of them */
const over = (x) => Math.cos(clamp((Math.abs(x - KNIT.w / 2) - 330) / 400, -1.2, 1.2) * 1.3) ** 2;
const stitchAt = (i, j) => {
  const x = (i + 0.5) * KNIT.x;
  const far = 1 - (j + 0.5) / KNIT.rows; // towards her knees the rows lie closer
  return [x + 26 * far * Math.sign(KNIT.w / 2 - x) * Math.abs(x / KNIT.w - 0.5) * 6, (j + 0.5) * KNIT.y - 46 * over(x) * (0.4 + 0.6 * far)];
};
const lightOn = (x, y) => {
  const slope = over(x - 40) - over(x + 40);
  const beam = clamp(1 - Math.abs(x - 250 - 0.95 * y) / 330) ** 0.6; // the light of the door lies across it
  return clamp(0.2 - 1.3 * slope + 0.22 * over(x) + 0.5 * beam);
};
/** Which stitches are of another colour: the letters are typed on a tiny sheet, one pixel is one stitch */
const pattern = (text, size, x, y, weight = 700) => memo(`stitches of ${text} ${size}`, () => {
  const [sheet, c] = canvas(KNIT.cols, KNIT.rows);
  type(c, text, x, y, { size, font: 'sans', weight, align: 'center', color: '#ffffff', sp: text.length > 1 ? 1.4 : 0 });
  const bytes = sheet.data();
  return (i, j) => bytes[4 * (j * KNIT.cols + i) + 3] > 118;
});
const NAME = () => pattern('MARY', 12.4, 42.6, 13);
const FOUR = () => pattern('4', 34, 42, 40);
const FIR = ['#0f2a2c', '#17403c', '#23594d', '#3b7a62', '#77a877'];
const WOOL = ['#7d4456', '#b06f78', '#dc9f9b', '#f7cdb8', '#fff0dc'];
/** One stitch: two threads that lean against each other */
function stitch(c, x, y, tones, light, size = 1) {
  const tone = tones[Math.min(4, Math.floor(light * 4.99))];
  const [darker, brighter] = [tones[Math.max(0, Math.floor(light * 4.99) - 1)], tones[Math.min(4, Math.floor(light * 4.99) + 1)]];
  for (const side of [-1, 1]) {
    c.fillStyle = side < 0 ? brighter : tone;
    c.beginPath();
    c.ellipse(x + side * 5.6 * size, y, 13.2 * size, 5.7 * size, side * -1.02, 0, 7);
    c.fill();
    c.fillStyle = darker;
    c.beginPath();
    c.ellipse(x + side * 8.4 * size, y + 4.4 * size, 9 * size, 1.9 * size, side * -1.02, 0, 7);
    c.fill();
  }
}
const knitted = (key, tones, has) => art(`knitted ${key}`, KNIT.w, KNIT.h, (c) => {
  const random = prng(337);
  for (let j = 0; j < KNIT.rows; j++) for (let i = 0; i < KNIT.cols; i++) {
    const uneven = 0.24 * (random() + random() - 1); // no stitch is quite like its neighbour
    if (!has(i, j)) continue;
    const [x, y] = stitchAt(i, j);
    stitch(c, x, y, tones, clamp(lightOn(x, y) + uneven, 0, 0.999));
  }
}, 1.4);
const wool = () => memo('the plain wool', () => art('plain wool', KNIT.w, KNIT.h, (c) => {
  form(c, my.box(0, 30, KNIT.w, KNIT.h), '#0b2023');
  c.drawImage(knitted('blanket', FIR, () => true), 0, 0, KNIT.w, KNIT.h);
}, 1.4));
/** The rows of a pattern are knitted one after the other, u 0..1 */
function knitIn(ctx, picture, [first, last], u) {
  if (u <= 0) return;
  const rows = mix(first, last, clamp(u));
  const row = Math.floor(rows);
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, KNIT.w, row * KNIT.y - 26);
  ctx.rect(0, row * KNIT.y - 26, KNIT.w * (0.25 + 0.5 * (rows - row)), KNIT.y);
  if (u >= 1) ctx.rect(0, 0, KNIT.w, KNIT.h);
  ctx.clip();
  ctx.drawImage(picture, 0, 0, KNIT.w, KNIT.h);
  ctx.restore();
}
/** The whole blanket, its middle above at (0, 0). gone 0..1 = how much of it has been unravelled, from below */
export function blanket(ctx, { name = 1, four = 1 } = {}) {
  ctx.save();
  ctx.translate(-KNIT.w / 2, 0);
  ctx.drawImage(wool(), 0, 0, KNIT.w, KNIT.h);
  knitIn(ctx, knitted('name', WOOL, NAME()), [2, 15], name);
  knitIn(ctx, knitted('four', WOOL, FOUR()), [12, 42], four);
  ctx.restore();
}
/** What the lap needs to know about itself, for the picture after it */
export const LAP = { ...KNIT, x: 960, y: 96, cell: [KNIT.x, KNIT.y], stitchAt };

/** Her sleeve and her hand on the wool, side −1 = the left one */
function herHand(ctx, t, side, strokes = 0) {
  const [x, y] = [960 + side * 640 - side * 18 * strokes, 742 + 10 * strokes];
  halo(ctx, x + 26, y + 40, 250, '#04110f', 0.7, { grain: 0.15, op: 'source-over', flat: 1.1 });
  hand(ctx, x, y, 470, { look: WHO.mary.look, side: side < 0 ? 'left' : 'right', pose: POSE.pat, yaw: side < 0 ? 172 : 172, pitch: -12, roll: -side * 24 - side * 3 * strokes, elbow: [960 + side * 960, 1420], t, l: 1, r: 0.15, top: 0.5, shade: 0.8 });
}
export function sceneLap(ctx, t, s, { hands = 1, bare = false } = {}) {
  const m = when(s);
  const near = 1 + 0.05 * s2(lin(m.b - 0.5, m.c + 0.4, t));
  ctx.fillStyle = '#200a1e';
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.translate(960, 560);
  ctx.scale(near, near);
  ctx.translate(-960, -560);
  // the floor before her chair with the light of the door on it
  form(ctx, my.box(-60, -60, W + 120, 420), '#3f162c');
  for (let i = 0; i < 9; i++) form(ctx, my.box(120 + i * 215, -60, 5, 420), '#26091e');
  form(ctx, [[180, -60], [760, -60], [1180, 360], [330, 360]], '#ffb58f', sh(0, 400, 0, -60, '#8a3a48', 0.7));
  halo(ctx, 470, 30, 640, '#ffb58f', 0.4, { grain: 0.4 });
  halo(ctx, 960, 250, 1050, '#150614', 0.85, { flat: 0.16, grain: 0.1, op: 'source-over' });
  // the arms of the chair
  for (const side of [-1, 1]) {
    const x = side < 0 ? -90 : 1690;
    form(ctx, rrPts(x, 130, 320, 1100, 96), side < 0 ? '#6b2744' : '#471733', sh(x, 0, x + 120, 0, '#ef9a86', side < 0 ? 0.85 : 0.45), sh(0, 110, 0, 210, '#f0a08c', 0.6), sh(x + 320, 0, x + 190, 0, '#210a1c', 0.8));
  }
  ctx.save();
  ctx.translate(LAP.x, LAP.y);
  blanket(ctx, { name: bare ? 1 : lin(m.name - 0.12, m.name + 0.42, t), four: bare ? 1 : lin(m.four - 0.1, m.four + 0.5, t) });
  ctx.restore();
  const strokes = 0.5 - 0.5 * Math.cos(clamp((t - m.name) / 1.3) * 2 * Math.PI);
  if (hands > 0) {
    ctx.save();
    ctx.translate(0, 700 * (1 - hands));
    herHand(ctx, t, -1, strokes);
    herHand(ctx, t, 1, 0);
    ctx.restore();
  }
  ctx.restore();
}

// ── transitions ──
/** 3.35 → 3.36: a word flies at us with the others. But this one stays: it comes to a stop, gets a body, swings back like a gate, and behind it lies her room */
export const wordStays = (next) => ({
  k: 'fn',
  lead: 0.85,
  dur: 1.45,
  fn(ctx, u, before, after, t, s) {
    const m = when(next);
    const size = 1750; // so big that one stem of its M reaches from the top to the bottom of the picture
    const em = widthOf(ctx, 'HOME', { size: 1 });
    const stem = widthOf(ctx, 'HO', { size: 1 }) + 0.155 - em / 2; // the left stem of the M, from the middle of the word
    const back = lin(0.4, 1, u);
    const cam = cameraAt(t, m);
    const settled = onScreen(cam, HOME);
    const settledFar = onScreen(cam, HOME.with(3, HOME[3] + HOME[6]));
    // where that stem stands: past the right edge, then slowly back across the picture
    const come = lin(0, 0.4, u) ** 2.2;
    const grown = mix(70, size, come);
    const edge = u < 0.4 ? mix(560, W + 240, come) : mix(W + 240, -300, s2(lin(0, 0.62, back)));
    const near = [edge - stem * grown, mix(660, 1160, come), em * grown, CAP * grown];
    const home = s2(lin(0.52, 0.9, back));
    const nearNow = near.map((v, i) => mix(v, settled[i], home));
    const heavy = s2(lin(0.3, 0.62, u));
    const farNow = near.map((v, i) => mix(i === 0 ? v + 190 * heavy : i === 1 ? v - 60 * heavy : v * mix(1, 0.86, heavy), settledFar[i], home));
    if (edge > -40) sceneWind(ctx, t, s);
    if (back > 0 && edge < W + 200) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(Math.max(-5, edge), -5, W * 2, H + 10);
      ctx.clip();
      ctx.drawImage(my.sheet(2, (c) => sceneRoom(c, t, next, { without: 'HOME' })), 0, 0);
      ctx.restore();
    }
    const cold = 1 - s2(lin(0.3, 0.6, u));
    solid(ctx, 'HOME', nearNow, farNow, {
      lit: heavy, a: lin(0, 0.12, u),
      colours: HOME[7].map((c, i) => mixHex(c, ['#16204e', '#24356e', '#0c1434'][i], Math.round(cold * 6) / 6)),
    });
    const last = lin(0.94, 1, u); // the last bit: she and her chair stand in front of it again
    if (last > 0) {
      ctx.globalAlpha *= last;
      ctx.drawImage(my.sheet(1, after), 0, 0);
    }
  },
});
/** 3.36 → 3.37: the camera climbs over the back of her chair and looks down */
export const overTheBack = (next) => ({
  k: 'fn',
  lead: 0.5,
  dur: 1.0,
  fn(ctx, u, before, after, t, s) {
    const down = s2(u);
    const [gap, tall] = [300, 640]; // where the chair fills the picture below the room
    const way = (H + tall - gap) * down;
    ctx.fillStyle = '#1a0818';
    ctx.fillRect(0, 0, W, H);
    if (way < H) {
      ctx.save();
      ctx.translate(0, -way);
      sceneRoom(ctx, t, s);
      ctx.restore();
    }
    const lap = H + tall - gap - way;
    if (lap < H) ctx.drawImage(my.sheet(1, after), 0, lap);
    // its back comes up like a hill: velvet, a seam, buttons
    const top = H - gap + 60 - way + 420 * (1 - lin(0, 0.3, u));
    if (u > 0 && u < 1) {
      const low = lap + mix(60, -24, lin(0.7, 1, u)); // at the end it has left the picture completely
      const hill = (q) => {
        q.moveTo(-60, top + 260);
        q.quadraticCurveTo(300, top, 960, top);
        q.quadraticCurveTo(1620, top, W + 60, top + 260);
        q.lineTo(W + 60, low - 150);
        q.quadraticCurveTo(1600, low, 960, low);
        q.quadraticCurveTo(320, low, -60, low - 150);
        q.closePath();
      };
      form(ctx, hill, '#4a1a38', sh(0, top - 20, 0, top + 230, '#e08478', 0.85), sh(0, low + 20, 0, low - 260, '#1c0819', 0.85));
      ctx.strokeStyle = 'rgba(255,196,160,.55)';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(-60, top + 318);
      ctx.quadraticCurveTo(300, top + 60, 960, top + 60);
      ctx.quadraticCurveTo(1620, top + 60, W + 60, top + 318);
      ctx.stroke();
      halo(ctx, 960, low - 10, 1200, '#12040f', 0.8 * lin(1, 0.8, u), { flat: 0.09, grain: 0.1, op: 'source-over' });
    }
    void next;
  },
});

export const maryShots = (out) => [
  { id: '3.36', draw: sceneRoom, out: overTheBack, fast: (s) => [[when(s).hardly - 0.2, when(s).out + 0.5]] },
  { id: '3.37', draw: sceneLap, out },
];
