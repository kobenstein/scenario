// Behind the door with two boards (H.12), and the gym with the three booths (H.13 to H.15).
import { art, bk, castShadow, clamp, flatLook, form, H, halo, lin, memo, mix, orb, orbIn, osc, P, personF, personS, plate, q4, rgba, ring, s2, sh, stage, W, words } from '../../../../bausatz/index.mjs';
import { booth, boothFigure, crowd, MACHINES, placed, stamp, TONE } from './signs.mjs';

const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

// ── H.12 · through the peephole ──
const EYE = { x: 1268, y: 452, r: 356 };
const doorArt = () => art('129 inner door', W, H, (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.16 + 0.34 * Math.exp(-((Math.hypot(x - EYE.x, y - EYE.y) / 560) ** 2)), [[0, '#0a0d30'], [0.35, '#171f62'], [0.7, '#4a3a7c'], [1, '#a4684e']], { grain: 0.26, seed: 41 }), 0, 0);
  // the panels of the door catch the light that falls out of the glass
  for (const [x, y, w, h] of [[800, -60, 936, 1010], [-60, -60, 250, 1010]]) {
    form(c, rect(x, y, w, h), null, sh(x + w + 30, 0, x + w - 26, 0, '#0a0d30', 0.8), sh(x - 26, 0, x + 22, 0, '#6a4f88', 0.65), sh(0, y + h + 20, 0, y + h - 24, '#6a4f88', 0.6));
  }
  form(c, rect(0, 1016, W, 64), '#0a0d30', sh(1300, 1000, 700, 1000, '#4a3a7c', 0.8));
  // chain and lock at the edge of the door
  form(c, (q) => q.roundRect(1800, 560, 74, 190, 14), TONE.brass[0], sh(1790, 0, 1830, 0, TONE.brass[1], 0.9), sh(1890, 0, 1846, 0, TONE.brass[2], 0.9));
  form(c, (q) => q.arc(1837, 620, 25, 0, 7), TONE.brass[2], orb(1829, 612, 22, TONE.brass[1], 1));
  form(c, rect(1828, 676, 18, 44), '#1a1238');
}, 1);
/** The landing outside, bent by the glass */
const landingArt = () => art('129 landing', 760, 760, (c) => {
  c.translate(380, 380);
  form(c, (q) => q.arc(0, 0, 379, 0, 7), '#8a5a4c', orb(0, -90, 330, '#ffd98e', 0.95, 1.3), orbIn(0, 0, 380, '#2c1f5c', 0.95));
  const bow = (x, wide) => { c.beginPath(); c.moveTo(x * 0.62, -64); c.quadraticCurveTo(x * 1.25, 0, x * 0.94, 300); c.lineWidth = wide; c.stroke(); };
  c.strokeStyle = rgba('#3a2558', 0.75);
  // the end of the corridor, walls, floor
  form(c, [[-92, -92], [92, -92], [92, 96], [-92, 96]], '#6a4a7c', orb(0, -30, 150, '#ffdf9c', 0.9));
  form(c, rect(-40, -46, 80, 142), '#3a2a64', sh(-50, 0, 10, 0, '#c98a56', 0.7));
  for (const x of [-330, 330]) bow(x, 7);
  form(c, (q) => { q.moveTo(-92, 96); q.quadraticCurveTo(-220, 200, -300, 380); q.lineTo(300, 380); q.quadraticCurveTo(220, 200, 92, 96); q.closePath(); }, '#4a2f5c', sh(0, 90, 0, 250, '#e2a263', 0.8));
  for (const y of [130, 186, 268]) {
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(-(y - 6), y);
    c.quadraticCurveTo(0, y + 26, y - 6, y);
    c.stroke();
  }
  // a row of doors on both sides
  for (const side of [-1, 1]) for (const [a, b, up, down] of [[120, 166, -96, 140], [214, 290, -150, 236]]) {
    form(c, [[side * a, up * 0.72], [side * b, up], [side * b, down], [side * a, down * 0.72]], '#5a3a5c', sh(side * a, 0, side * b, 0, '#e2a263', 0.55), sh(0, down, 0, 0, '#2a1a4c', 0.7));
  }
  form(c, (q) => q.ellipse(0, -196, 58, 16, 0, 0, 7), '#fff0c8');
}, 1.5);
const bill = (c, t, s) => {
  // folded twice, so it stands off his hand
  form(c, [[-130, -210], [122, -226], [140, -10], [-112, 12]], TONE.paper[0], sh(-140, -200, 60, -60, TONE.paper[1], 0.95), sh(150, 20, 40, -90, TONE.paper[2], 0.7));
  form(c, [[-122, -106], [131, -120], [131, -112], [-122, -98]], rgba(TONE.paper[2], 0.6));
  c.rotate(-0.06);
  words(c, t, [{ w: 'RENT', t: s.w('rent') }], 0, -128, { size: 100, align: 'center', color: '#2a2146' });
  words(c, t, [{ w: 'DUE', t: s.w('due') }], 0, -26, { size: 100, align: 'center', color: '#2a2146' });
};
const PLANK = { w: 640, h: 74 };
const plankArt = (seed) => (c) => {
  const [base, lit, dark] = TONE.plank;
  form(c, rect(0, 0, PLANK.w, PLANK.h), base, sh(0, -10, 0, 40, lit, 0.9), sh(0, PLANK.h + 6, 0, 40, dark, 0.85), sh(PLANK.w + 20, 0, PLANK.w - 120, 0, dark, 0.5));
  c.strokeStyle = rgba(TONE.plank[2], 0.45);
  c.lineWidth = 2.4;
  for (let i = 0; i < 5; i++) {
    c.beginPath();
    c.moveTo(0, 12 + i * 13);
    c.bezierCurveTo(200, 4 + i * 15 + 6 * Math.sin(seed + i), 420, 18 + i * 12, PLANK.w, 12 + i * 13 + 5 * Math.sin(seed * 2 + i));
    c.stroke();
  }
  for (const x of [40, PLANK.w - 40]) form(c, (q) => q.arc(x, PLANK.h / 2, 6, 0, 7), dark);
};
/** What the way into the gym carries itself */
export const carried = { boards: false };
const YOU = { x: 430, y: 1062, h: 900 };
/** Where the two boards are in your arms: [x, y, rotation, size] */
const HELD = [[500, 566, -0.13, 0.98], [486, 634, -0.06, 0.98]];
const board = (ctx, i, [x, y, rot, size], den) => placed(ctx, x, y, size, rot, (c) => {
  form(c, rect(-PLANK.w / 2 + 4, -PLANK.h / 2 + 12, PLANK.w, PLANK.h), rgba('#0a0d30', 0.45));
  stamp(c, `plank ${i}`, PLANK.w, PLANK.h, plankArt(i + 2), -PLANK.w / 2, -PLANK.h / 2, 1, den);
});
/** When he knocks: on "start", "building", "week" and twice before that */
const knocks = (s) => [s.w('start') - 0.42, s.w('start'), s.w('building'), s.w('week')];
const DOOR = 1.012; // the size of the picture of the door
/** How far the door still swings from the last knock, −1..1 */
const jolt = (t, s) => knocks(s).reduce((sum, at) => sum + ring(t - at, 6, 9), 0);
export function peepholeShot(ctx, t, s) {
  const shaken = jolt(t, s);
  ctx.save();
  ctx.translate(960, 540); // the whole door trembles, a little larger so that no edge shows
  ctx.scale(DOOR, DOOR);
  ctx.translate(-960 + 9 * shaken, -540 + 3 * shaken);
  ctx.drawImage(doorArt(), 0, 0);
  // the light of the glass falls into the room and onto you
  form(ctx, [[EYE.x - 230, EYE.y - 290], [EYE.x - 230, EYE.y + 290], [40, 1180], [-260, 320]], null, sh(EYE.x, EYE.y, 300, 700, '#e2a263', 0.2));
  halo(ctx, EYE.x, EYE.y, 720, P.amber, 0.42, { flat: 0.6 });
  ctx.save();
  ctx.beginPath();
  ctx.arc(EYE.x, EYE.y, EYE.r, 0, 7);
  ctx.clip();
  const size = (EYE.r * 2) / 760;
  ctx.drawImage(landingArt(), EYE.x - EYE.r, EYE.y - EYE.r, EYE.r * 2, EYE.r * 2);
  // the landlord, close to the glass: head large, feet far away
  const hits = Math.max(...knocks(s).map((at) => (t < at ? s2(lin(at - 0.16, at, t)) : 1 - s2(lin(at + 0.03, at + 0.2, t)))));
  const lean = s2(lin(s.w('week') - 0.3, s.w('rent') + 0.1, t));
  placed(ctx, EYE.x - 92 + osc(t, 3) - 16 * lean, EYE.y + 590 + 20 * hits + 24 * lean, size * (1 + 0.05 * hits + 0.17 * lean), 0.01 * Math.sin(t) + 0.03 * hits, (c) => {
    c.transform(1.12, 0, 0, 1, 0, 0);
    personF(c, 0, 0, 830, { ...crowd(2), hair: 'short', t, arms: 'hold', raise: 0.3 + 0.2 * lean + 0.12 * hits, l: 1, r: 1, shade: 0.45, nod: -0.25, thing: (q) => { q.scale(0.98, 1); q.translate(-46, 30); bill(q, t, s); } });
  });
  form(ctx, (q) => q.arc(EYE.x, EYE.y, EYE.r, 0, 7), null, orbIn(EYE.x, EYE.y, EYE.r * 1.03, '#150f3c', 0.85));
  ctx.restore();
  brassRing(ctx);
  // you, with everything you wanted to begin with
  personS(ctx, YOU.x, YOU.y, YOU.h, { t, l: 0.1, r: 1, front: 1, shade: 0.75, arms: 'carry', hold: 1, nod: 0.12 - 0.3 * lean, turn: 0.82, lean: -0.1 - 0.1 * shaken - 0.16 * lean, load: (c) => {
    c.save();
    c.translate(0, 26);
    // the hammer lies on top
    c.restore();
  } });
  if (!carried.boards) HELD.forEach((place, i) => board(ctx, i, [place[0], place[1] + osc(t, 2.5, i) + 8 * shaken, place[2] + 0.012 * shaken * (i ? 1 : -1), place[3]], 1.5));
  if (!carried.boards) hands(ctx, t, 8 * shaken);
  ctx.restore();
}
/** Your forearms and hands round the boards, and the hammer in the front one */
function hands(ctx, t, off = 0) {
  const y = osc(t, 2.5) + off;
  placed(ctx, 640, 590 + y, 1, -0.5, (c) => { // hammer
    form(c, (q) => q.roundRect(-150, -11, 300, 22, 10), '#8a5a3c', sh(0, -14, 0, 3, '#e2b27c', 0.9), sh(0, 16, 0, 2, '#3a2238', 0.8));
    form(c, [[118, -54], [168, -54], [172, 36], [156, 60], [128, 60], [114, 36]], TONE.steel[0], sh(110, 0, 146, 0, TONE.steel[1], 0.9), sh(184, 0, 150, 0, TONE.steel[2], 0.9));
  });
  for (const [x, dy] of [[404, 676], [596, 636]]) {
    form(ctx, (q) => q.roundRect(x - 27, dy - 34 + y, 54, 62, 24), '#b47a50', sh(x + 40, 0, x + 2, 0, '#ffd9a0', 0.85), sh(x - 34, 0, x - 4, 0, '#6a3f3c', 0.8));
    form(ctx, (q) => { for (const k of [-1, 0, 1]) q.rect(x - 1 + k * 13, dy - 30 + y, 2.4, 34); }, rgba('#6a3f3c', 0.6));
  }
}
const brassRing = (ctx) => stamp(ctx, 'peephole ring', 900, 900, (c) => {
  form(c, (q) => { q.arc(450, 450, 428, 0, 2 * Math.PI); q.closePath(); q.moveTo(450 + 354, 450); q.arc(450, 450, 354, 0, 2 * Math.PI, true); q.closePath(); }, TONE.brass[0], sh(90, 90, 470, 470, TONE.brass[1], 0.95), sh(820, 830, 470, 470, TONE.brass[2], 0.95));
  c.strokeStyle = rgba(TONE.brass[2], 0.8);
  c.lineWidth = 5;
  for (const r of [390, 372]) { c.beginPath(); c.arc(450, 450, r, 0, 7); c.stroke(); }
  c.strokeStyle = rgba('#fff3cf', 0.75);
  c.lineWidth = 6;
  c.beginPath();
  c.arc(450, 450, 408, 3.4, 4.6);
  c.stroke();
}, EYE.x - 450, EYE.y - 450, 1);

/** H.12 → H.13: the two boards leave your arms, close over the whole picture and open the gym between them */
export function boardsOpen(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const close = q4(lin(0, 0.47, u));
  const open = q4(lin(0.33, 0.98, u));
  carried.boards = true;
  if (close < 1) before(ctx);
  carried.boards = false;
  const wide = 2060 / PLANK.w;
  const tall = 556;
  if (open > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 540 - 580 * open, W, 1160 * open);
    ctx.clip();
    after(ctx);
    ctx.restore();
  }
  [0, 1].forEach((i) => {
    const [x, y] = HELD[i].map((v, axis) => (axis < 2 ? [960, 540][axis] + (v - [960, 540][axis]) * DOOR : v));
    const [rot, size] = [HELD[i][2], HELD[i][3] * DOOR];
    const side = i ? 1 : -1;
    const [px, py] = [mix(x, 960, close), mix(y + osc(t, 2.5, i), 540 + side * tall / 2, close) + side * 600 * open];
    placed(ctx, px, py, 1, rot * (1 - close), (c) => {
      c.scale(mix(size, wide, close), mix(size, tall / PLANK.h, close));
      form(c, rect(-PLANK.w / 2 + 4, -PLANK.h / 2 + 12, PLANK.w, PLANK.h), rgba('#0a0d30', 0.45 * (1 - close)));
      stamp(c, `plank ${i}`, PLANK.w, PLANK.h, plankArt(i + 2), -PLANK.w / 2, -PLANK.h / 2, 1, 1.5);
    });
    if (close > 0.5) form(ctx, rect(0, py - side * (tall / 2) - 4, W, 8), rgba('#5a3517', 0.8 * (close - 0.5) * 2));
  });
  if (close < 0.35) {
    ctx.save();
    ctx.globalAlpha *= 1 - lin(0, 0.35, close);
    ctx.translate(960, 540);
    ctx.scale(DOOR, DOOR);
    ctx.translate(-960, -540);
    hands(ctx, t);
    ctx.restore();
  }
  return undefined;
}

// ── H.13 to H.15 · the gym, and who comes out of the booths ──
const GYM = stage({ h: 1.42, d: 5, yh: 420 });
const BOOTH_Z = 1.1;
const MIDDLE = 0.46; // the row stands a little to the right, you to the left of it
const BOOTH_H = 640;
export const booths = MACHINES.map((who, i) => ({ who, x: GYM.X(MIDDLE + (i - 1) * 1.6, BOOTH_Z), y: GYM.Y(0, BOOTH_Z), h: BOOTH_H }));
const WALL_Z = 4.6;
const FLOOR = GYM.Y(0, WALL_Z);
const gymArt = () => art('129 gym', W, H, (c) => {
  c.drawImage(plate(W, H, (x, y) => (y < FLOOR ? 0.14 + 0.2 * Math.exp(-((Math.hypot((x - 960) * 0.55, y - 560) / 330) ** 2)) : 0.16 + 0.3 * Math.exp(-((Math.hypot((x - 960) * 0.5, y - 860) / 260) ** 2))), [[0, '#070a28'], [0.25, '#111a58'], [0.6, '#1f4c86'], [1, '#3a9ab8']], { grain: 0.28, seed: 51 }), 0, 0);
  const at = (x, y, z) => GYM.pt(x, y, z);
  // high windows with a little night in them
  for (let i = -3; i <= 3; i++) {
    const [x, y] = at(i * 2.2, 4.35, WALL_Z);
    const k = GYM.k(WALL_Z);
    form(c, rect(x - 0.86 * k, y - 0.2 * k, 1.72 * k, 1.05 * k), '#22307e', sh(0, y - 60, 0, y + 200, '#5a6fd0', 0.7));
    c.fillStyle = '#0b1140';
    for (const v of [-0.3, 0.27]) c.fillRect(x + v * k, y - 0.2 * k, 7, 1.05 * k);
    c.fillRect(x - 0.86 * k, y + 0.3 * k, 1.72 * k, 6);
  }
  // wall bars left and right
  for (const side of [-1, 1]) {
    const x0 = side < 0 ? at(-5.1, 0, WALL_Z)[0] : at(3.5, 0, WALL_Z)[0];
    const k = GYM.k(WALL_Z);
    for (let b = 0; b < 3; b++) form(c, rect(x0 + b * 0.78 * k, FLOOR - 2.75 * k, 9, 2.75 * k), '#5a4a78', sh(x0 + b * 0.78 * k - 4, 0, x0 + b * 0.78 * k + 8, 0, '#a884a0', 0.6));
    for (let r = 0; r < 12; r++) form(c, rect(x0, FLOOR - 0.22 * k - r * 0.225 * k, 1.58 * k, 6), '#6a5684', sh(side < 0 ? x0 + 1.6 * k : x0, 0, x0 + 0.5 * k, 0, '#a884a0', 0.7));
  }
  // the hoop over the middle
  const [hx, hy] = at(MIDDLE * 1.42, 3.02, WALL_Z - 1);
  const k = GYM.k(WALL_Z - 1);
  form(c, rect(hx - 0.9 * k, hy - 0.86 * k, 1.8 * k, 1.08 * k), '#33428e', sh(hx, hy + 0.4 * k, hx, hy - 0.4 * k, '#5a78c4', 0.7));
  c.strokeStyle = '#8fa0dc';
  c.lineWidth = 6;
  c.strokeRect(hx - 0.86 * k, hy - 0.82 * k, 1.72 * k, 1 * k);
  c.strokeRect(hx - 0.26 * k, hy - 0.36 * k, 0.52 * k, 0.4 * k);
  form(c, rect(0, FLOOR - 9, W, 9), '#0b1140');
  // the lines of the court
  c.save();
  c.globalAlpha = 0.5;
  for (const [x0, z0, x1, z1] of [[-6, 0.15, 6, 0.15], [-2.9, 0.15, -2.9, WALL_Z], [2.9, 0.15, 2.9, WALL_Z], [-6, 3.6, 6, 3.6]]) {
    const across = z0 === z1;
    const d = 0.05;
    form(c, across ? [at(x0, 0, z0), at(x1, 0, z1), at(x1, 0, z1 + d * 1.6), at(x0, 0, z0 + d * 1.6)] : [at(x0 - d, 0, z0), at(x0 + d, 0, z0), at(x1 + d, 0, z1), at(x1 - d, 0, z1)], '#8fb6dc');
  }
  c.strokeStyle = '#8fb6dc';
  c.lineWidth = 8;
  c.beginPath();
  for (let i = 0; i <= 80; i++) c.lineTo(...at(1.7 * Math.cos((i / 80) * 6.283), 0, -1.9 + 1.7 * Math.sin((i / 80) * 6.283)));
  c.stroke();
  c.restore();
  for (const side of [-1, 1]) form(c, side < 0 ? rect(-10, 0, 300, H) : rect(W - 290, 0, 300, H), null, sh(side < 0 ? 0 : W, 500, side < 0 ? 290 : W - 290, 500, '#070a28', 0.85));
}, 1);
/** The task sheet: what stands on it is shown in the next picture */
export const TASK = { w: 170, h: 220 };
const taskArt = (c) => {
  form(c, rect(0, 0, TASK.w, TASK.h), '#f3e6c6', sh(-20, -20, 90, 130, '#fffaea', 0.9), sh(TASK.w + 30, TASK.h + 20, 70, 130, '#c2a684', 0.6));
  c.fillStyle = rgba('#3a3060', 0.8);
  for (let i = 0; i < 3; i++) c.fillRect(20, 40 + i * 44, [120, 100, 128][i], 13);
};
export const taskSheet = (ctx, x, y, w, rot = 0) => placed(ctx, x, y, w / TASK.w, rot, (c) => stamp(c, 'task sheet', TASK.w, TASK.h, taskArt, -TASK.w / 2, -TASK.h / 2, 1, 2));

const HERE = { x: -1.78, z: -0.55 };
/** You come in from below the camera and stop to the left of the booths */
const walkIn = (s, t) => {
  const from = s.w('I asked') - 0.55;
  const dur = 1.75;
  const share = lin(from, from + dur, t);
  const way = share < 0.75 ? share * 1.14 : 0.855 + 0.145 * Math.sin(((share - 0.75) / 0.25) * Math.PI / 2) ; // steady steps, then a stop
  const z = mix(-4.25, HERE.z, clamp(way));
  return { z, x: mix(-1.12, HERE.x, clamp(way)), ph: (z - HERE.z) / 1.05 + 0.02, amp: share <= 0 ? 1 : 1 - s2(lin(0.78, 1, share)), share };
};
const HANDOVER = 0.75;
/** Where the sheet sticks out beside you while you hold it */
const HELD_AT = (k) => [GYM.X(HERE.x, HERE.z) + 0.3 * k, GYM.Y(0, HERE.z) - 1.02 * k];
/** When the three are called, and when each of them gets its sheet */
const called = (s) => [s.w('Claude'), s.w('Astra'), s.w('Gemini')];
const HOLDS = { w: 250, up: 556 }; // the sheet in both hands: its width and its height over the feet, in units of the figure
/** Where the sheet for booth i is on its way from your hand into theirs. The way into H.16 goes through the one in the middle. */
const sheetAt = (i, t, s) => {
  const go = called(s)[i] + 0.36;
  const u = q4(lin(go, go + HANDOVER, t));
  const from = HELD_AT(GYM.k(HERE.z));
  const { x, y, h } = boothFigure(booths[i], { step: 1 });
  const size = h / 1320;
  return { u, go, x: mix(from[0], x, u), y: mix(from[1], y - HOLDS.up * size, u) - (150 + 40 * i) * Math.sin(Math.PI * u), w: mix(0.23 * GYM.k(HERE.z), HOLDS.w * size, u), rot: 0.1 * (1 - u) + 0.45 * Math.sin(Math.PI * u) * (i % 2 ? 1 : -1) };
};
export function sheetOutline(t, s) {
  const { x, y, w } = sheetAt(1, s.b, s);
  const h = (w * TASK.h) / TASK.w;
  const zoom = camera(t, s);
  return rect(x - w / 2, y - h / 2, w, h).map((point) => point.map((v, axis) => CLOSER_AT[axis] + (v - CLOSER_AT[axis]) * zoom));
}
const CLOSER_AT = [800, 640]; // so that you and the third booth stay in the picture
const camera = (t, s) => 1 + 0.2 * lin(s.a + 0.2, s.b, t);
const coneArt = () => memo('129 gym cone', () => plate(620, 700, (x, y) => {
  const half = mix(60, 290, y / 700);
  const side = Math.abs(x - 310) / half;
  return side >= 1 ? 0 : 0.95 * (1 - side ** 3) * (1 - 0.62 * (y / 700));
}, [[0, '#8fc0ff', 0], [0.5, '#a9d2ff', 0.2], [1, '#eaf6ff', 0.52]], { grain: 0.36, seed: 57 }));
/** The lamp over a booth. since = seconds after its switch: it flickers once, then it stays. a = how bright */
function ceilingLamp(ctx, place, since, a) {
  const burns = 0.75 * lin(0, 0.1, since) * (1 - lin(0.1, 0.2, since)) + s2(lin(0.2, 0.42, since));
  const on = burns * a;
  const wide = 0.262 * place.h;
  if (burns < 1) form(ctx, [[place.x - wide, place.y - place.h], [place.x + wide, place.y - place.h], [place.x + wide, place.y - 4], [place.x - wide, place.y - 4]], rgba('#060a26', 0.66 * (1 - burns))); // until then its booth is only a dark box
  const swing = 0.05 * Math.sin(since * 3.1) * Math.exp(-0.5 * Math.max(0, since));
  placed(ctx, place.x, -30, 1, swing, (c) => {
    form(c, [[-70, 24], [70, 24], [34, -30], [-34, -30]], '#1b2568', sh(0, 30, 0, -10, on > 0.3 ? '#cfe6ff' : '#3f59a8', 0.7));
    if (on <= 0.01) return;
    c.globalCompositeOperation = 'screen';
    c.globalAlpha *= 0.85 * on;
    c.drawImage(coneArt(), -310, 22, 620, 860);
  });
  if (on > 0.01) halo(ctx, place.x, place.y + 10, 300, '#a9d2ff', 0.5 * on, { flat: 0.24 });
}
export function gymShot(ctx, t, s) {
  const names = called(s);
  const zoom = camera(t, s);
  ctx.save();
  ctx.translate(...CLOSER_AT);
  ctx.scale(zoom, zoom);
  ctx.translate(-CLOSER_AT[0], -CLOSER_AT[1]);
  ctx.drawImage(gymArt(), 0, 0);
  // one lamp after the other goes on under the roof, each over its booth: the test may begin
  const fires = [s.w('So I ran'), s.w('experiment') - 0.12, s.w('experiment') + 0.36];
  const swell = s2(lin(s.w('three') - 0.2, s.w('powerful') + 0.4, t));
  // before they have names, a lamp behind one curtain after the other throws their shadow on it, then behind all three
  const beats = [s.w('three'), s.w('most'), s.w('powerful')];
  const all = s.w('intelligences');
  booths.forEach((place, i) => {
    const since = t - beats[i] + 0.12;
    const wake = t - names[i] + 0.2;
    const lamp = Math.max(lin(0, 0.14, since) * (1 - 0.75 * s2(lin(0.55, 1.1, since))), 0.95 * lin(0, 0.2, t - all + 0.1)) * (1 - lin(0, 0.12, wake));
    const open = bk(lin(0, 0.42, wake), 1.1);
    const gate = s2(lin(0.04, 0.4, wake));
    const step = s2(lin(0.26, 0.86, wake));
    const sheet = sheetAt(i, t, s);
    const takes = s2(lin(sheet.go + 0.2, sheet.go + HANDOVER - 0.08, t)); // both hands come up to it
    const reads = s2(lin(sheet.go + HANDOVER, sheet.go + HANDOVER + 0.3, t));
    const greets = lin(0.5, 0.75, wake) * (1 - lin(0.95, 1.25, wake));
    const lit = Math.max(0.5 * lamp, s2(lin(0, 0.4, wake)));
    // the pool of light on the floor, and the shadow behind it
    if (lamp > 0) halo(ctx, place.x, place.y - 330, 620, P.c2, 0.5 * lamp);
    halo(ctx, place.x, place.y + 30, 330 + 60 * swell + 60 * lit, P.c2, (0.5 + 0.35 * swell) * (0.55 + 0.45 * lit), { flat: 0.24 });
    form(ctx, [[place.x - 176, place.y - 6], [place.x + 176, place.y - 6], [place.x + 196, place.y + 12], [place.x - 196, place.y + 12]], rgba('#050822', 0.55));
    booth(ctx, place.x, place.y - 6 * lamp, place.h, {
      who: place.who, open, gate, step, on: 1, seep: (0.75 + 0.5 * swell) * (1 - open), shadow: lamp, name: s2(lin(0.05, 0.36, wake)), t: t + i, den: 1,
      pose: {
        arms: 'carry', hold: takes, loadW: HOLDS.w, talk: 0.7 * greets, glow: 0.45, l: i === 0 ? 1 : 0.5, r: 1,
        turn: mix(-0.55, [0.12, 0, -0.12][i], reads) * s2(lin(0.5, 0.8, wake)) + 0.06 * Math.sin(t * 1.4 + 2 * i), nod: 0.35 * greets - 0.75 * reads, tilt: [0.05, -0.05, 0.05][i] * reads,
        load: sheet.u < 1 ? null : (c, x, y, w, h, { look }) => { if (!look) taskSheet(c, x, -HOLDS.up, HOLDS.w); },
      },
    });
  });
  booths.forEach((place, i) => ceilingLamp(ctx, place, t - fires[i], 1 - 0.8 * s2(lin(s.w('three') - 0.6, s.w('three') - 0.1, t))));
  const { x, z, ph, amp, share } = walkIn(s, t);
  if (share > 0) {
    const k = GYM.k(z);
    const feet = GYM.pt(x, 0, z);
    const looksAt = names.reduce((sum, name, i) => mix(sum, [0.42, 0.62, 0.8][i], s2(lin(name - 0.3, name + 0.1, t))), 0.5);
    const gives = Math.max(...[0, 1, 2].map((i) => { const late = t - sheetAt(i, t, s).go; return lin(-0.25, 0, late) * (1 - lin(0.1, 0.45, late)); }));
    const figure = { t, back: 1, away: 0.85, turn: looksAt, arms: 'carry', hold: 1, ph, amp, nod: 0.2 + 0.25 * gives, lean: 16 * gives };
    castShadow(ctx, GYM, x, z, { light: [MIDDLE - 1, 1.6, BOOTH_Z], tip: [feet[0] - 260, feet[1] + 0.7 * k], col: '#050822', a: 0.7, fig: (q) => personF(q, 0, 0, 1000, { ...figure, look: flatLook('#050822') }) });
    const holding = sheetAt(2, t, s).u <= 0;
    if (holding) taskSheet(ctx, feet[0] + 0.3 * k, feet[1] - (1.02 + 0.02 * amp * Math.sin(ph * 12.6)) * k, 0.23 * k, 0.1);
    [0, 1, 2].forEach((i) => { const { x: px, y: py, w, rot, u } = sheetAt(i, t, s); if (u > 0 && u < 1) { halo(ctx, px, py, 160, P.amber, 0.25 * Math.sin(Math.PI * u)); taskSheet(ctx, px, py, w, rot); } });
    personF(ctx, ...feet, 1.75 * k, { ...figure, l: 0.1, r: 1, shade: 0.8 });
  }
  ctx.restore();
}
