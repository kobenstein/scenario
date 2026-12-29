// Station B, 2.16 to 2.18: the wall with two windows, and the fair at night where a tower of hoops reads one small photo.
import { art, blob, canvas, clamp, dress, even, form, H, halo, kf, lin, memo, mix, morph, osc, P, personF, personS, prng, q4, ring, s2, scaled, STRIDE, type, W, words, xo } from '../../../../bausatz/index.mjs';
import { WINDOW } from './a_places.mjs';
import { box, bulb, clipTo, faded, ground, near, on, onRope, rope, shot, TAU, through } from './b_kit.mjs';
import { body, fade, hoop, rim, you } from './signs.mjs';

const smooth = (points) => (c) => blob(c, points);
const open = (points) => (c) => blob(c, points, { close: false });

// ── 2.16 · a dark wall, a narrow window with the tube, and a round one that opens like a lens ──
export const SLIT = { x: 420, y: 118, w: 214, h: 640 };
export const IRIS = { x: 1290, y: 436, r: 300 };
const BLADES = 9;
/** open 0..1 = the blades, tube 0..1 = light in the narrow window, light(c) paints what lies behind the lens */
export function twoWindows(ctx, t, { open: wide, tube = 1, light, spark = 0 }) {
  ground(ctx, 'b two windows', (x, y) => 0.1 + 0.62 * near(x, y, 527, 440, 430, 1.5, 1.5) + (y > 842 ? 0.1 : 0), [[0, '#071826'], [0.35, '#123a50'], [0.7, '#4a5a52'], [1, '#c08a46']]);
  if (wide > 0) halo(ctx, IRIS.x, IRIS.y, 900, '#e08a5c', 0.62 * wide, { grain: 0.4 });
  // the floor with the light of both windows
  form(ctx, box(-120, 842, W + 240, 400), '#0a2234', fade(0, 1150, 0, 842, '#05111e', 0.8));
  halo(ctx, 527, 880, 560, '#d9923e', 0.6 * tube, { flat: 0.16 });
  halo(ctx, IRIS.x, 900, 760, '#f0a070', 0.7 * wide, { flat: 0.17 });
  form(ctx, box(-120, 836, W + 240, 9), '#1d4a5c');
  narrowWindow(ctx, t, SLIT.x, SLIT.y, SLIT.w, SLIT.h, tube);
  lens(ctx, wide, light, spark);
  const turn = s2(lin(0.05, 0.6, wide));
  // you, small between both
  ctx.save();
  ctx.globalAlpha *= 0.5;
  form(ctx, (c) => c.ellipse(mix(960, 850, turn), 912, 130, 9, 0.03, 0, 7), '#04101c');
  ctx.restore();
  you(ctx, 880, 908, 250, { t, age: 60, yaw: mix(-1.35, 1.35, turn), stoop: 0.22, nod: 0.45, l: mix(1, 0.25, turn), r: mix(0.2, 1, turn), top: 0.6 });
}
/** The tall window with the tube of amber blood */
export function narrowWindow(ctx, t, x, y, w, h, lit = 1) {
  form(ctx, box(x - 24, y - 24, w + 48, h + 48), '#0b2434', fade(x + w, 0, x - 24, 0, '#a5743c', 0.55 * lit), fade(0, y + h + 24, 0, y + h - 60, '#e0a050', 0.6 * lit));
  form(ctx, box(x, y, w, h), '#31261f', fade(0, y + h, 0, y, '#c98236', 0.95 * lit), fade(x, 0, x + w * 0.7, 0, '#123040', 0.7));
  const [cx, half, top, foot] = [x + w / 2, w * 0.27, y + h * 0.07, y + h * 0.95];
  const glass = (c) => { c.moveTo(cx - half, top); c.lineTo(cx - half, foot - half); c.arc(cx, foot - half, half, Math.PI, 0, true); c.lineTo(cx + half, top); c.closePath(); };
  halo(ctx, cx, y + h * 0.6, h * 0.62, P.amber, 0.55 * lit);
  body(ctx, glass, '#4c6a72', fade(cx - half, 0, cx + half * 0.6, 0, '#bfe0dc', 0.5));
  ctx.save();
  clipTo(ctx, glass);
  const level = y + h * 0.27;
  const line = Array.from({ length: 9 }, (_, i) => [cx - half * 1.1 + (i / 8) * half * 2.2, level + 5 * Math.sin(t * 2.2 + i * 0.7)]);
  form(ctx, [...line, [cx + half * 1.2, foot + 9], [cx - half * 1.2, foot + 9]], '#e08a24', fade(cx - half, 0, cx + half * 0.3, 0, '#ffd27a', 0.95), fade(cx + half, 0, cx - half * 0.1, 0, '#8a3c18', 0.8), fade(0, foot + 6, 0, foot - h * 0.4, '#a84c18', 0.6));
  form(ctx, limbLine(line, 7), '#ffe9a8');
  ctx.restore();
  form(ctx, box(cx - half * 0.72, level + 30, half * 0.2, h * 0.46), 'rgba(255,250,224,.75)');
  form(ctx, box(cx - half * 1.22, top - 16, half * 2.44, 34), '#6f8a90', fade(cx + half, 0, cx - half, 0, '#173846', 0.8));
}
const limbLine = (line, thick) => [...line, ...line.toReversed().map(([x, y]) => [x, y + thick])];
/** The round window: a brass ring with rivets and blades that turn outwards. light(c) = what lies behind */
function lens(ctx, wide, light, spark) {
  const { x, y, r } = IRIS;
  form(ctx, (c) => c.arc(x + 14, y + 22, r + 62, 0, 7), 'rgba(3,10,20,.6)');
  const outer = (c) => c.arc(x, y, r + 54, 0, 7);
  body(ctx, outer, '#17394a', rim(outer, '#e0a05c', 22, 0.25 + 0.6 * wide), fade(x - r, y - r, x + r * 0.4, y + r * 0.4, '#5f8a8c', 0.6));
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * TAU + 0.17;
    const [px, py] = [x + Math.cos(a) * (r + 29), y + Math.sin(a) * (r + 29)];
    if (spark > 0) bulb(ctx, px, py, 11, spark);
    else form(ctx, (c) => c.arc(px, py, 9, 0, 7), '#0b2030', fade(px + 8, py + 8, px - 4, py - 4, '#7aa0a0', 0.8));
  }
  ctx.save();
  clipTo(ctx, (c) => c.arc(x, y, r, 0, 7));
  light(ctx);
  const hole = r * mix(0.03, 1.02, wide);
  const turn = -0.9 * wide;
  const at = (i, d = hole) => [x + Math.cos((i / BLADES) * TAU + turn) * d, y + Math.sin((i / BLADES) * TAU + turn) * d];
  if (wide < 0.995) for (let i = 0; i < BLADES; i++) {
    const [a, b, c1] = [at(i - 1), at(i), at(i + 1)];
    const far = (p, q) => { const long = Math.hypot(q[0] - p[0], q[1] - p[1]); return [q[0] + ((q[0] - p[0]) / long) * r * 2.4, q[1] + ((q[1] - p[1]) / long) * r * 2.4]; };
    const blade = [b, c1, far(b, c1), far(a, b)];
    const mid = [(b[0] + c1[0]) / 2, (b[1] + c1[1]) / 2];
    form(ctx, blade, ['#1a3c4e', '#20465a', '#173546'][i % 3], fade(...mid, mix(mid[0], blade[2][0], 0.12), mix(mid[1], blade[2][1], 0.12), '#f2b27c', 0.25 + 0.65 * wide), fade(...blade[3], mix(blade[3][0], b[0], 0.7), mix(blade[3][1], b[1], 0.7), '#081a28', 0.8));
    form(ctx, [b, far(a, b), [far(a, b)[0] + 5, far(a, b)[1] + 5], [b[0] + 3, b[1] + 3]], '#6d9aa0');
  }
  ctx.restore();
  rim((c) => c.arc(x, y, r + 2, 0, 7), '#05111c', 14, 0.9)(ctx);
}

/**
 * Out of 2.15 into 2.16: the camera goes along the dark wall while the window of the room closes to a slit, and the chandelier in it is the tube.
 * before, after = the two pictures · push = size of the old one about the point (1240, 420) at the end of its shot
 */
export function windowToTube(ctx, u, before, after, push) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const go = q4(lin(0, 0.9, u));
  const out = (x, y) => [1240 + (x - 1240) * push, 420 + (y - 420) * push];
  const [x0, y0] = out(WINDOW.x, WINDOW.y);
  const [w0, h0] = [WINDOW.w * push, WINDOW.h * push];
  const lamp = out(1420, 0)[0]; // the chandelier in the window
  const middle = mix(lamp, SLIT.x + SLIT.w / 2, go);
  const shift = middle - lamp;
  const shut = q4(lin(0.1, 0.8, u)); // the window grows narrow around the chandelier
  const [left, right] = [mix(x0 - lamp, -SLIT.w / 2, shut), mix(x0 + w0 - lamp, SLIT.w / 2, shut)];
  const [top, foot] = [mix(y0, SLIT.y, shut), mix(y0 + h0, SLIT.y + SLIT.h, shut)];
  ctx.save();
  ctx.translate(shift, 0);
  before(ctx);
  ctx.restore();
  // the new wall comes from the right, with a soft edge
  const [page, c] = memo('b wall page', () => ({ pair: canvas() })).pair;
  c.reset();
  c.setTransform(ctx.getTransform());
  c.save();
  c.translate(middle - SLIT.x - SLIT.w / 2, 0);
  after(c);
  c.restore();
  const edge = mix(W + 80, -900, q4(lin(0.02, 0.8, u)));
  const g = c.createLinearGradient(edge, 0, edge + 700, 0);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, '#000');
  c.globalCompositeOperation = 'destination-in';
  c.fillStyle = g;
  c.fillRect(-20, -20, W + 40, H + 40);
  ctx.save();
  ctx.resetTransform();
  ctx.drawImage(page, 0, 0);
  ctx.restore();
  const old = 1 - s2(lin(0.6, 0.92, u));
  if (old <= 0) return undefined;
  ctx.save(); // what stands in the window until the tube is there
  ctx.globalAlpha *= old;
  const hole = [[middle + left, top], [middle + right, top], [middle + right, foot], [middle + left, foot]];
  form(ctx, hole.map(([x, y], i) => [x + (i === 1 || i === 2 ? 24 : -24) * shut, y + (i > 1 ? 24 : -24) * shut]), '#0b2434');
  clipTo(ctx, hole);
  const high = (foot - top) / h0;
  ctx.translate(middle, foot);
  ctx.scale(high, high);
  ctx.translate(-lamp, -(y0 + h0));
  before(ctx);
  ctx.restore();
  return undefined;
}

// ── 2.17, 2.18 · the fair ──
export const GROUND = 880;
const CABIN = { x: 1062, y: 510, w: 250, h: 370 };
const CURTAIN = { x: 1078, y: 566, w: 108, h: 188 };
const SLOT = { x: 1262, y: 588 };
export const STRIP = { w: 50, h: 200 };
const SLATE = dress('slate', 'light', { hair: '#3a3048' });
const BARKER = dress('plum', 'tan', { hair: '#20142e' });

const TOWER = Array.from({ length: 13 }, (_, i) => ({ x: 1490 + 34 * Math.sin(i * 2.3), y: 742 - i * 71, r: 330 - i * 9 + 26 * Math.sin(i * 1.9), tilt: mix(0.15, -0.36, i / 12), rot: 0.1 * Math.sin(i * 1.7 + 0.6) }));
const towerArt = (part) => art(`b tower ${part}`, 1000, 1180, (c) => {
  c.translate(-990, 200);
  for (const { x, y, r, tilt, rot } of TOWER) hoop(c, x, y, r, { tilt, rot, part, thick: 0.021, lit: 1, t: 3 });
});
function fairGround(ctx, t) {
  ground(ctx, 'b fair sky', (x, y) => clamp(0.08 + 0.86 * clamp((y - 80) / 800) ** 2 + 0.3 * near(x, y, 330, 640, 520, 0.9)), [[0, '#130f3a'], [0.3, '#2a1a56'], [0.6, '#6a2f66'], [0.82, '#b85c50'], [1, '#f0a45a']]);
  ctx.drawImage(art('b fair far', W + 240, 620, (c) => {
    c.translate(120, 0);
    for (const [x, w, h, tone] of [[-60, 330, 260, '#3c2258'], [560, 260, 210, '#442660'], [800, 380, 300, '#3a2056'], [1660, 420, 280, '#3a2056'], [1300, 300, 200, '#442660']]) { // tents
      const top = 460 - h;
      const roof = [[x, 330], [x + w * 0.3, top + h * 0.36], [x + w / 2, top, 1], [x + w * 0.7, top + h * 0.36], [x + w, 330]];
      form(c, (q) => { blob(q, roof, { close: false }); q.lineTo(x + w * 0.94, 500); q.lineTo(x + w * 0.06, 500); q.closePath(); }, tone, fade(0, 500, 0, 300, '#c46a54', 0.75));
      for (let i = 1; i < 6; i += 2) form(c, [[x + w / 2, top], [x + (w * i) / 6, 336], [x + (w * (i + 1)) / 6, 336]], 'rgba(228,140,96,.35)');
      form(c, [[x + w / 2 - 2, top - 46], [x + w / 2 + 2, top - 46], [x + w / 2 + 2, top + 4], [x + w / 2 - 2, top + 4]], tone);
      form(c, [[x + w / 2 + 2, top - 46], [x + w / 2 + 46, top - 34], [x + w / 2 + 2, top - 20]], '#e09a5a');
    }
    const random = prng(5);
    for (let i = 0; i < 70; i++) { // people far away
      const [x, h] = [random() * 2040 - 60, 58 + random() * 34];
      form(c, (q) => { q.roundRect(x, 512 - h * 0.72, h * 0.3, h, 9); q.moveTo(x + h * 0.32, 512 - h * 0.85); q.arc(x + h * 0.15, 512 - h * 0.85, h * 0.13, 0, 7); }, ['#2a1746', '#341c4e', '#221340'][i % 3], fade(0, 512, 0, 440, '#8a4650', 0.5));
    }
  }), -120, 330, W + 240, 620);
  form(ctx, box(-160, 816, W + 320, 420), '#3a1e4a', fade(0, 806, 0, 960, '#c87a52', 0.8), fade(0, 1130, 0, 930, '#150c30', 0.95));
  for (const [i, line] of [[[-80, 120], [760, 330], 70], [[760, 330], [1960, 40], 130], [[-80, 330], [420, 250], 40]].entries()) {
    rope(ctx, ...line, '#241540', 3);
    onRope(...line, [13, 17, 8][i]).forEach(([x, y], k) => bulb(ctx, x, y + 9, 8, 0.82 + 0.18 * Math.sin(t * 1.9 + k * 1.3 + i)));
  }
}
function tower(ctx, t, part, read) {
  const sway = 0.006 * Math.sin(t * 0.7);
  scaled(ctx, 1490, 860, 1, (c) => {
    if (part === 'back') halo(c, 0, -420, 640, '#1fa0c8', 0.4 + 0.15 * read, { flat: 1.3 });
    c.drawImage(towerArt(part), -500, -1060, 1000, 1180);
    TOWER.forEach(({ x, y, r, tilt, rot }, i) => { // a glint climbs from hoop to hoop
      const a = t * 0.9 + i * 0.8;
      if ((Math.sin(a) * tilt >= 0) !== (part === 'front')) return;
      const [px, py] = [Math.cos(a) * r, Math.sin(a) * r * tilt];
      const up = clamp(1 - Math.abs(((t * 3.4 + 20) % 15) - i) / 2);
      halo(c, x - 1490 + px * Math.cos(rot) - py * Math.sin(rot), y - 860 + px * Math.sin(rot) + py * Math.cos(rot), 60 + 60 * up, P.c1, (0.5 + 0.5 * up) * s2(clamp(3 * Math.abs(Math.sin(a)))), { grain: 0.2 });
    });
  }, sway);
}
/** The stand GUESS YOUR AGE */
function stand(ctx, t) {
  ctx.drawImage(art('b stand', 600, 640, (c) => {
    c.translate(70, 0);
    form(c, box(10, 200, 460, 300), '#5a2a58', fade(240, 210, 240, 480, '#f0a060', 0.75), fade(-20, 0, 150, 0, '#2a1448', 0.8));
    for (const x of [6, 456]) form(c, box(x, 150, 22, 480), '#7a3e5c', fade(x + 24, 0, x, 0, '#2c1646', 0.8));
    const strip = 480 / 8;
    for (let i = 0; i < 8; i++) { // awning
      const [a, b] = [i * strip, (i + 1) * strip];
      const shape = (q) => { q.moveTo(mix(40, a, 1) * 0.86 + 34, 120); q.lineTo(b * 0.86 + 34, 120); q.lineTo(b, 206); q.arc((a + b) / 2, 206, strip / 2, 0, Math.PI); q.closePath(); };
      form(c, shape, i % 2 ? '#f0dcb4' : '#8a3a6a', fade(0, 250, 0, 150, i % 2 ? '#c07a5c' : '#4a1c50', 0.8));
    }
    const board = (q) => q.roundRect(20, 14, 440, 104, 12);
    body(c, board, '#35205e', rim(board, '#f0b46a', 9, 0.9), fade(0, 130, 0, 40, '#8a4a5e', 0.6));
    type(c, 'GUESS YOUR AGE', 240, 86, { size: 56, align: 'center', color: P.g1 });
    // counter
    const front = [[-10, 470], [490, 470], [476, 640], [4, 640]];
    form(c, front, '#74345c', fade(0, 480, 0, 640, '#2c1444', 0.9));
    for (let i = 0; i < 6; i++) form(c, box(30 + i * 78, 494, 40, 160), 'rgba(240,190,130,.16)');
    form(c, box(-24, 450, 528, 26), '#d99a5c', fade(0, 478, 0, 452, '#7a3a4c', 0.7));
  }), -20, 262, 600, 640);
  for (let i = 0; i < 11; i++) bulb(ctx, 78 + i * 40.6, 262, 7, 0.6 + 0.4 * Math.sin(t * 4 + i * Math.PI));
}
const hat = (c, h) => scaled(c, 0, 0, h, (q) => { // a straw hat on a head at (0, −.93 h)
  form(q, (p) => p.ellipse(0, -0.968, 0.1, 0.017, 0, 0, 7), '#e8c98a', fade(0.1, 0, -0.04, 0, '#9a6a4a', 0.7));
  form(q, (p) => p.roundRect(-0.058, -1.034, 0.116, 0.068, 0.012), '#f2d9a0', fade(0.06, 0, -0.03, 0, '#a87850', 0.8));
  form(q, (p) => p.rect(-0.058, -0.992, 0.116, 0.022), '#5a2a58');
});
/** His card, in units of the body */
const card = (text, turn = 0) => (c) => {
  c.save();
  c.rotate(turn);
  form(c, (q) => q.roundRect(-96, -190, 192, 150, 12), '#f3e4c0', fade(0, -40, 0, -190, '#d09a68', 0.5));
  type(c, text, 0, -78, { size: 118, align: 'center', color: '#3a1c4c' });
  form(c, box(-7, -44, 14, 90), '#8a5a3c');
  c.restore();
};

/** The photo booth. flash 0..1, lift 0..1 = the curtain is raised by its left corner */
function cabin(ctx, t, { flash, lift, sway }) {
  const { x, y, w, h } = CABIN;
  halo(ctx, x + w / 2, y + 160, 420, '#ffcf90', 0.5, { grain: 0.4 });
  // inside
  form(ctx, box(x + 12, y + 40, 128, h - 52), '#2a1a48', fade(0, y + 40, 0, y + 260, '#e8a868', 0.55 + 0.4 * flash));
  const seat = GROUND - 14 - 92;
  form(ctx, box(1124, seat, 12, 94), '#120c2c');
  form(ctx, (c) => c.ellipse(1130, seat, 40, 9, 0, 0, 7), '#8a5a5c');
  ctx.save();
  clipTo(ctx, box(x + 12, y + 40, 128, h - 40));
  you(ctx, 1112, GROUND - 14, 322, { t, age: 60, yaw: 0.86, sit: 1, arms: 'knee', l: 0.3, r: 1, top: 0.7, stoop: 0.15 });
  if (flash > 0) form(ctx, box(x, y, 160, h), `rgba(255,250,228,${0.75 * flash})`);
  ctx.restore();
  // shell: a frame with the opening cut out, panel on the right
  ctx.drawImage(art('b cabin', 340, 460, (c) => {
    c.translate(45 - x, 70 - y);
    const shell = (q) => { q.roundRect(x, y, w, h, 26); q.moveTo(x + 14, y + 52); q.lineTo(x + 14, y + h - 12); q.lineTo(x + 136, y + h - 12); q.lineTo(x + 136, y + 52); q.closePath(); };
    body(c, shell, '#efd9b2', fade(x + w, 0, x + w * 0.45, 0, '#a86a62', 0.75), fade(0, y + h, 0, y + h * 0.45, '#8a4a5c', 0.7), rim((q) => q.roundRect(x, y, w, h, 26), '#fff6d8', 8, 0.7));
    form(c, box(x + 136, y + 52, 8, h - 64), '#6a3a56');
    const lensRing = (q) => q.arc(x + 178, y + 96, 25, 0, 7);
    body(c, lensRing, '#24184a', rim(lensRing, '#c98a5c', 7, 0.9));
    form(c, (q) => q.arc(x + 172, y + 90, 7, 0, 7), '#8fe6ff');
    form(c, (q) => q.roundRect(SLOT.x - 34, SLOT.y - 9, 68, 15, 7), '#24184a');
    for (let i = 0; i < 3; i++) form(c, box(x + 154, y + 300 + i * 18, 84, 7), '#b27a6a');
    const roof = (q) => q.roundRect(x - 14, y - 8, w + 28, 42, 12);
    body(c, roof, '#2f7f8a', fade(0, y + 36, 0, y, '#0f3f56', 0.7), rim(roof, '#c8f0e4', 5, 0.7));
    type(c, 'PHOTOS', x + w / 2, y + 25, { size: 30, font: 'sans', weight: 700, sp: 10, color: '#fff4d0', align: 'center' });
  }, 1.7), x - 45, y - 70, 340, 460);
  // the curtain
  const c0 = CURTAIN;
  const lifted = lift ** 0.9;
  const n = 7;
  const hem = Array.from({ length: n + 1 }, (_, i) => {
    const u = i / n;
    return [mix(c0.x + u * c0.w, c0.x + c0.w * (0.5 + 0.5 * u), lifted * (1 - u)) + 4 * sway * Math.sin(t * 3 + u * 5), c0.y + c0.h - lifted * (1 - u) ** 1.2 * c0.h * 0.72 + (i % 2 ? 5 : 0) + 3 * sway * Math.sin(t * 4 + i)];
  });
  const cloth = (q) => { q.moveTo(c0.x - 3, c0.y - 6); q.lineTo(c0.x + c0.w + 3, c0.y - 6); [...hem].toReversed().forEach((p) => q.lineTo(...p)); q.closePath(); };
  body(ctx, cloth, '#7a2f6c', fade(0, c0.y + c0.h, 0, c0.y + 40, '#3c1650', 0.75), fade(c0.x, 0, c0.x + 60, 0, '#d07a78', 0.5), (q) => {
    hem.forEach(([px, py], i) => { if (i % 2) rim(open([[c0.x + (i / n) * c0.w, c0.y - 10], [mix(c0.x + (i / n) * c0.w, px, 0.6), mix(c0.y, py, 0.6)], [px, py]]), '#35124a', 8, 0.8, { open: true })(q); });
  });
  if (flash > 0) {
    halo(ctx, c0.x + 54, c0.y + 190, 420, '#fff4d8', 0.95 * flash, { grain: 0.3 });
    form(ctx, box(c0.x - 3, c0.y + c0.h + 2, c0.w + 6, 90), `rgba(255,252,236,${0.8 * flash})`);
  }
}
/** The strip of four photos, 50 × 200 with its upper edge at y = 0. band 0..1 = it turns into the band of ages */
export function photoStrip(c, band = 0) {
  c.drawImage(art('b strip', 60, 210, (q) => {
    q.translate(5, 5);
    form(q, (p) => p.roundRect(0, 0, 50, 200, 3), '#fbf1d8', fade(50, 0, 10, 0, '#d8a888', 0.5));
    for (let i = 0; i < 4; i++) {
      const y = 5 + i * 48.5;
      form(q, box(5, y, 40, 44), ['#4d8a94', '#5a7fa0', '#4d8a94', '#6a7a9c'][i], fade(0, y + 44, 0, y, '#213f5e', 0.7));
      q.save();
      clipTo(q, box(5, y, 40, 44));
      personF(q, 25 + [0, 2, -2, 0][i], y + 128, 124, { look: { ...dress(['#f0b02c', '#ffe391', '#9a5d17'], 'light', { hair: '#cdd5ef' }) }, hair: 'bob', arms: 'down', turn: [0, 0.5, -0.5, 0][i], nod: [0, 0.3, 0, -0.3][i] });
      q.restore();
    }
  }, 4), -30, -5, 60, 210);
  if (band <= 0) return;
  c.save();
  c.globalAlpha *= band;
  form(c, (p) => p.roundRect(-25, 0, 50, 200, 3), '#2b2a5e', fade(-25, 0, 20, 0, P.g4, 0.85));
  c.restore();
}
/** Over the thing under the cloth: the cloth itself. go 0 = covers it … 1 = hangs from the hand at `hand` */
function cover(ctx, t, go, hand) {
  const { x, y, w, h } = CABIN;
  const full = even([[x - 34, GROUND + 4, 1], [x - 26, y + 180], [x - 16, y - 16], [x + 60, y - 62], [x + w * 0.62, y - 78], [x + w + 14, y - 20], [x + w + 22, y + 170], [x + w + 44, GROUND + 6, 1], [x + w * 0.75, GROUND - 6], [x + w / 2, GROUND + 6], [x + w * 0.22, GROUND - 7]], 120);
  const flying = even([[hand[0] - 210, hand[1] + 210], [hand[0] - 270, hand[1] + 40], [hand[0] - 180, hand[1] - 70], [hand[0] - 60, hand[1] - 66], [hand[0] + 14, hand[1] - 14], [hand[0] + 12, hand[1] + 26], [hand[0] - 20, hand[1] + 130], [hand[0] - 90, hand[1] + 250]], 120);
  const down = even([[hand[0] - 64, GROUND + 4], [hand[0] - 58, GROUND - 50], [hand[0] - 26, hand[1] + 90], [hand[0] - 12, hand[1] + 4], [hand[0] + 8, hand[1] - 8], [hand[0] + 18, hand[1] + 10], [hand[0] + 34, GROUND - 90], [hand[0] + 82, GROUND - 26], [hand[0] + 88, GROUND + 6], [hand[0] + 10, GROUND + 9]], 120);
  const shape = go < 0.55 ? morph(full, flying, q4(go / 0.55)) : morph(flying, down, s2((go - 0.55) / 0.45));
  const spot = (i) => shape[((i % 120) + 120) % 120];
  body(ctx, smooth(shape.filter((_, i) => i % 3 === 0)), '#5b3a86', fade(shape[30][0], 0, spot(90)[0], 0, '#2c184e', 0.75), fade(spot(95)[0], 0, spot(60)[0], 0, '#e09a78', 0.6), (c) => {
    for (const [a, b, wide] of [[4, 62, 26], [112, 72, 30], [12, 52, 20], [104, 80, 18]]) rim(open([spot(a), [mix(spot(a)[0], spot(b)[0], 0.5) + 12, mix(spot(a)[1], spot(b)[1], 0.5)], spot(b)]), '#2c184e', wide, 0.7, { open: true })(c);
  });
}

const CLOSE = on(1180, 880, 1.5, 1010, 902);
/** The camera from the whole fair (0) to the booth (1), about the one point that both framings share */
export const fairCam = (go) => {
  const s = CLOSE.s ** go;
  return { s, x: (CLOSE.x * (1 - s)) / (1 - CLOSE.s), y: (CLOSE.y * (1 - s)) / (1 - CLOSE.s) };
};
/** Where the strip hangs on the page at the end */
export const stripAt = (cam) => { const [x, y] = through(cam, [SLOT.x, SLOT.y]); return { x, y, s: cam.s }; };
/**
 * marks = seconds: pull (the cloth goes), near (the camera goes to the booth), photo, better, just, looking, end · cam = framing
 * strip false = the strip has left
 */
export function fair(ctx, t, { pull, photo, just, looking, cam, strip = true }) {
  const flash = t < photo ? s2(lin(photo - 0.1, photo, t)) : (1 - lin(photo + 0.06, photo + 0.6, t)) ** 2;
  shot(ctx, cam, (c) => {
    fairGround(c, t);
    const read = s2(lin(photo + 1.6, photo + 2, t));
    const big = 1 - 0.62 * s2(lin(pull + 0.35, pull + 1.3, t)); // the giant goes dim, the small booth is what it was all about
    faded(c, big, (q) => { tower(q, t, 'back', read); tower(q, t, 'front', read); });
    stand(c, t);
    // the barker: behind his stand he lowers the card, later he comes over
    const leaves = photo - 0.4;
    const down = s2(lin(pull + 0.55, pull + 1.25, t));
    if (t < leaves + 0.2) {
      c.save();
      clipTo(c, box(-100, 0, 700, 714));
      const lean = 6 * osc(t, 1, 3);
      personF(c, 262 + lean, 900, 372, { t, look: BARKER, arms: 'hold', raise: mix(1, 0.1, down), thing: card('?', mix(0, 0.5, down)), turn: mix(-0.1, 0.8, down), nod: mix(0, -0.35, down), l: 0.6, r: 1 });
      c.translate(262 + lean, 900);
      hat(c, 372);
      c.restore();
    }
    cabin(c, t, { flash, lift: kf(t, [[just - 0.15, 0], [looking + 0.25, 1, q4]]), sway: 0.6 + 2 * flash });
    if (strip) stripOut(c, t, { photo });
    const go = lin(pull - 0.1, pull + 0.85, t);
    const yank = kf(t, [[pull - 0.25, 0], [pull, -0.5, s2], [pull + 0.28, 1, xo], [pull + 1.2, 0.3, s2]]);
    const ax = 1474 + 16 * yank;
    const hand = [ax - 79, 880 - 0.632 * 342];
    if (go < 1 || t < pull + 40) cover(c, t, q4(go) * 0.4 + go * 0.6, hand);
    form(c, (q) => q.ellipse(ax + 30, GROUND + 3, 90, 9, 0, 0, 7), 'rgba(20,8,40,.55)');
    personS(c, ax, GROUND, 342, { t, look: SLATE, flip: true, arms: 'pull', lean: -0.25 * yank, away: 0.75, nod: 0.1, l: 0.5, r: 1 });
    if (t > leaves) { // he walks in from the left and looks behind the curtain
      const x = kf(t, [[leaves, 330], [just - 0.05, 1016, (u) => u]]);
      const amp = 1 - s2(lin(just - 0.35, just, t));
      const bow = 0.24 * s2(lin(just, looking + 0.2, t));
      form(c, (q) => q.ellipse(x + 10, GROUND + 6, 70, 8, 0, 0, 7), 'rgba(20,8,40,.55)');
      const up = q4(lin(looking + 0.05, looking + 0.55, t)); // his card swings up from beside his leg, now with a number
      c.save();
      c.translate(x - 26, GROUND - 176);
      c.rotate(mix(3, -0.3, up) + 0.25 * ring(t - looking - 0.5, 2, 4));
      c.scale(0.5 * Math.max(0.04, Math.abs(1 - 2 * lin(0.3, 0.7, up))), 0.5);
      card(up > 0.5 ? '47' : '?')(c);
      c.restore();
      personS(c, x, GROUND + 4, 342, { t, look: BARKER, ph: (x - 330) / (STRIDE * 342), amp, arms: t > just - 0.4 ? 'open' : 'down', act: s2(lin(just - 0.4, just, t)), bow, nod: -0.1, l: 0.3, r: 1 });
      c.save();
      c.translate(x + 9, GROUND + 4);
      hat(c, 342);
      c.restore();
    }
    reading(c, t, { photo });
  });
}
/** The strip comes out of its slot */
function stripOut(c, t, { photo }) {
  const out = kf(t, [[photo + 0.5, 0], [photo + 0.62, 0.3, s2], [photo + 0.86, 0.34], [photo + 1.1, 1, xo]]);
  if (out <= 0) return;
  c.save();
  clipTo(c, box(SLOT.x - 60, SLOT.y, 130, 400));
  c.translate(SLOT.x, SLOT.y - STRIP.h * (1 - out));
  c.rotate(0.05 * ring(t - photo - 1, 1.4, 1.5));
  form(c, box(-21, 6, 54, 200), 'rgba(40,14,50,.45)');
  photoStrip(c);
  c.restore();
}
/** The hoop at the booth runs down along the strip and stops where it says 60 */
function reading(c, t, { photo }) {
  const come = xo(lin(photo + 1.3, photo + 1.9, t));
  if (come <= 0) return;
  const y = kf(t, [[photo + 1.5, SLOT.y + 8], [photo + 2.5, SLOT.y + 188, s2], [photo + 3.3, SLOT.y + 132, s2]]) + osc(t, 1.5, 2);
  const settled = s2(lin(photo + 3.1, photo + 3.5, t));
  hoop(c, SLOT.x, y, 58, { tilt: 0.3, lit: come, t, thick: 0.045, scan: 0.9 * (1 - 0.6 * settled), scanDepth: 0.5 });
  if (settled > 0) {
    const [px, py] = [SLOT.x + 74, y];
    faded(c, settled, (q) => {
      form(q, (p) => p.roundRect(px, py - 27, 76, 54, 10), '#0b2c48', fade(px, 0, px + 60, 0, '#1fa0c8', 0.6));
      type(q, '60', px + 38, py + 18, { size: 54, align: 'center', color: P.c0 });
    });
  }
}

// ── the board: first only his name, then his sentence, word by word ──
const SMALL = [470, 74, 560, 112];
const LARGE = [76, 46, 1406, 262];
/** grow 0..1 = from the name to the sentence, up 0..1 = pulled up again */
export function board(ctx, t, { grow, name, gone, lines }) {
  const e = q4(grow);
  const [x, y0, w, h] = SMALL.map((v, i) => mix(v, LARGE[i], e));
  const y = y0 - (1 - name) * 300 - q4(gone) * 420 + 3 * osc(t, 1, 5);
  if (y < -h - 20) return;
  for (const px of [x + 40, x + w - 40]) rope(ctx, [px, -80], [px, y + 4], 0, '#241540', 6);
  form(ctx, (c) => c.roundRect(x + 10, y + 16, w, h, 18), 'rgba(16,6,36,.5)');
  const path = (c) => c.roundRect(x, y, w, h, 18);
  body(ctx, path, '#2a1a56', fade(0, y + h, 0, y, '#4a2560', 0.85), rim(path, '#f0b46a', 12, 0.9));
  const count = 2 * (Math.round(mix(12, 27, e) / 1) + 0);
  const around = 2 * (w + h);
  for (let i = 0; i < count; i++) {
    const d = (i / count) * around;
    const [px, py] = d < w ? [x + d, y] : d < w + h ? [x + w, y + d - w] : d < 2 * w + h ? [x + 2 * w + h - d, y + h] : [x, y + around - d];
    bulb(ctx, px, py, 6.5, 0.62 + 0.38 * Math.sin(t * 3 + i * Math.PI));
  }
  const label = { font: 'sans', weight: 700, color: P.amber };
  const size = mix(37, 28, e);
  type(ctx, 'ALEX ZHAVORONKOV', mix(x + w / 2 - 218, x + 54, e), y + mix(70, h - 30, e), { ...label, size, sp: mix(4, 3, e) });
  const rest = s2(lin(0.7, 1, grow));
  if (rest > 0) type(ctx, '· INSILICO MEDICINE · ORIGINAL AUDIO · BIOCENTURY 2026', x + 408, y + h - 30, { ...label, weight: 600, size: 26, sp: 3, color: '#e8c8a4', a: rest });
  if (grow > 0.9) lines.forEach((line, i) => words(ctx, t, line, x + 52, y + 88 + i * 82, { size: 70, color: P.cream }));
}
export const boardLines = (list) => { // the sentence in two lines, in quotation marks
  const all = list.map((word, i) => ({ ...word, w: `${i === 0 ? '“' : ''}${word.w}${i === list.length - 1 ? '”' : ''}` }));
  return [all.slice(0, 10), all.slice(10)];
};
