// S.70 to the end: the stairs of a train station in the morning, the hand on the handle, the suitcase that goes up, and the quiet end picture.
import { clamp, dress, form, halo, LOOK, mix, personS, s2, scaled, STRIDE } from '../../../../bausatz/index.mjs';
import { aim, hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { climber, posesAt } from './g_climb.mjs';
import { blot, cloud, hills, lay, lineOf, motes, paged, scenery, suitcase, TAU } from './g_kit.mjs';
import { body, fade, giantFront, rim, you } from './signs.mjs';

export const STAIRS = { x: 800, y: 900, tread: 106, rise: 58, count: 6 }; // the first edge, the floor, the steps up to the landing
const TALL = 440;
const CASE = 150; // height of the suitcase
/** Place of a foot on step n, 0 = the floor before the stairs */
const tread = (n, dx = 0) => [STAIRS.x + STAIRS.tread * (n - 0.42) + dx, STAIRS.y - STAIRS.rise * n];
const LANDING = STAIRS.y - STAIRS.rise * STAIRS.count;
const ARCH = { x: 1546, w: 290, top: 70 }; // the bright way out at the top
const COMMUTER = dress('indigo', 'tan', { hair: '#2a1a3c' });
export const stairsOutline = () => {
  const { x, y, tread: wide, rise, count } = STAIRS;
  return [[x, y], ...Array.from({ length: count }, (_, i) => [[x + i * wide, y - (i + 1) * rise], [x + (i + 1) * wide, y - (i + 1) * rise]]).flat(), [2060, LANDING]];
};

/** The sky and the hills behind the station, warm 0..1 = the sun gets stronger */
function morning(ctx, t, warm) {
  scenery(ctx, 'station sky', (c) => {
    lay(c, 1660, 420, 1250, [[0, '#5f78c4'], [0.3, '#8f9ad8'], [0.55, '#dcb0c4'], [0.78, '#ffcf9c'], [1, '#fff4cc']], { base: 0.14, seed: 301, flat: 0.8 });
    hills(c, [[760, 772, 740, '#a892c8', '#ffe4bc'], [822, 806, 800, '#7f86b8', '#ffe0ac'], [866, 858, 850, '#5f7aa0', '#ffe6a8']], [1660, 560]);
  }, [1660, 420, 1500, 0.08, 0.62]);
  for (const [x, y, w, speed, seed] of [[160, 300, 300, 9, 1], [620, 610, 250, 6, 3], [980, 170, 330, 11, 5], [-160, 720, 220, 7, 2]]) cloud(ctx, ((x + 260 + speed * (t - 1020)) % 2300) - 260, y, w, { base: '#dcb4cc', dark: '#9a94cc', side: 1, seed });
  halo(ctx, 1660, 400, 760, '#fff0b8', 0.35 + 0.4 * warm, { grain: 0.35 });
}
/** A far train that crosses the land behind the platform, u 0..1 */
function train(ctx, u) {
  if (u <= 0 || u >= 1) return;
  const x = mix(-900, 1500, u);
  for (let i = 0; i < 5; i++) {
    const [a, y] = [x + i * 168, 836];
    body(ctx, (q) => q.roundRect(a, y, 160, 66, i === 4 ? [6, 26, 8, 6] : 6), '#d0703a', fade(a + 80, y - 4, a + 80, y + 40, '#ffe6b0', 0.8));
    for (let k = 0; k < 5; k++) form(ctx, (q) => q.roundRect(a + 12 + k * 28, y + 14, 20, 22, 3), '#4a5aa8', fade(a + 30 + k * 28, y + 8, a + 12 + k * 28, y + 25, '#fff4cc', 0.8));
  }
}
/** Stairs, landing and the wall of the station with its bright archway */
function stone(ctx) {
  const { x, y, tread: wide, rise, count } = STAIRS;
  scenery(ctx, 'station stone', (c) => {
    // the wall on the landing with the archway
    const wall = [[1474, LANDING], [1474, -140], [2060, -140], [2060, LANDING]];
    const arch = (q) => { q.moveTo(ARCH.x, LANDING); q.lineTo(ARCH.x, ARCH.top + ARCH.w / 2); q.arc(ARCH.x + ARCH.w / 2, ARCH.top + ARCH.w / 2, ARCH.w / 2, Math.PI, 0); q.lineTo(ARCH.x + ARCH.w, LANDING); q.closePath(); };
    body(c, wall, '#8a72b4', fade(ARCH.x + ARCH.w / 2, 330, 1450, 200, '#ffd8a8', 0.85), fade(1460, 560, 1640, 300, '#5a4a98', 0.35));
    for (let py = -110; py < LANDING; py += 74) lineOf(c, [[1474, py], [2060, py]], [[3, '#6a559c', 0.45]]);
    form(c, (q) => { arch(q); }, '#6a4f9c');
    c.save();
    c.translate(ARCH.x + ARCH.w / 2, LANDING);
    c.scale(0.86, 0.93);
    c.translate(-ARCH.x - ARCH.w / 2, -LANDING);
    form(c, arch, '#fff2c4', fade(ARCH.x + 60, LANDING, ARCH.x + 120, 120, '#ffc97c', 0.7));
    c.restore();
    lineOf(c, [[1474, -140], [1474, LANDING]], [[9, '#ffe6c0', 0.8]], { cap: 'butt' });
    // floor of the platform and the stairs
    form(c, [[-140, y], [2060, y], [2060, 1210], [-140, 1210]], '#8f7ab8', fade(1300, y, 700, 1160, '#ffdcae', 0.85), fade(-140, 1210, 300, 940, '#4f4696', 0.7));
    for (const px of [-300, 0, 300, 600, 900, 1200, 1500]) lineOf(c, [[960 + (px - 960) * 0.8, y], [960 + (px - 960) * 1.5, 1210]], [[4, '#6a559c', 0.5]]);
    lineOf(c, [[-140, 962], [2060, 962]], [[12, '#ffc24e', 0.85], [3, '#fff4c8', 0.9]]);
    for (let i = count - 1; i >= 0; i--) {
      const [a, top] = [x + i * wide, y - (i + 1) * rise];
      form(c, [[a, top], [2060, top], [2060, y + 2], [a, y + 2]], ['#7d68ae', '#8570b4'][i % 2], fade(a, top, a + 420, y, '#c49ac0', 0.5), fade(1500, y + 20, 1200, top, '#4a4090', 0.75));
      form(c, [[a, top], [a + 18, top], [a + 18, y + 2], [a, y + 2]], '#5a4a9a', fade(a, top, a, y, '#8a72b4', 0.5));
      form(c, [[a - 8, top], [i === count - 1 ? 2060 : a + wide, top], [i === count - 1 ? 2060 : a + wide, top + 13], [a - 8, top + 13]], '#f0c8a8', fade(a + wide, top - 6, a - 40, top + 14, '#fff8dc', 0.9));
    }
  }, [1560, 500, 1500, 0.1, 0.55]);
}
// ── how you go up ── hip x, y · near foot x, y, roll · far foot x, y, roll · stoop, lean, nod · hand with the case forward, up · other hand forward, up · turn and front of the case
const P3 = ([x, y], roll = 0) => [x, y, roll];
/** hip above a place between the feet, low = units it sinks */
const over = (x, y, low) => [x, y - (500 - low) * (TALL / 1000)];
const START = 690;
const state = (hip, near, far, posture, grip, other, rot) => [...hip, ...near, ...far, ...posture, ...grip, ...other, rot];
export const GRIPPED = state(over(START, 900, 24), P3([START - 6, 900]), P3([START + 18, 900]), [0.3, 30, -0.35], [150, -112], [-50, -20], 0);
/** The way up as a list of states, `go` = when the suitcase starts to swing, settle = when you stand at the top */
export function climbKeys(go) {
  const floor = STAIRS.y;
  const [n, f] = [P3([START - 6, floor]), P3([START + 18, floor])];
  const lunge = [tread(2, -6)[0], tread(2)[1], 0];
  const list = [
    [go - 0.6, GRIPPED],
    [go - 0.12, state(over(START - 26, floor, 54), n, f, [0.34, 40, -0.2], [-40, -60], [120, 60], 0.55)], // swings back, the knees give
    [go + 0.12, state(over(START + 22, floor, 40), P3([START + 60, floor - 70], 0.2), f, [0.2, 60, 0.2], [130, 30], [-60, 60], -0.35)],
    [go + 0.42, state(over(tread(1)[0] - 38, tread(1)[1], 66), lunge, P3([START + 26, floor], 0.5), [0.16, 86, 0.8], [250, 418], [-190, 90], -1.12)], // the great step of the poster
    [go + 1.0, state(over(tread(1)[0] - 26, tread(1)[1], 62), lunge, P3([START + 26, floor], 0.56), [0.14, 90, 0.8], [254, 430], [-186, 96], -1.05)],
  ];
  // then step after step, the far foot first
  let at = go + 1.0;
  let [low, high] = [P3([START + 26, floor], 0.56), lunge];
  for (let step = 3; step <= STAIRS.count; step++) {
    const farMoves = step % 2 === 1;
    const goal = P3(tread(step, -4));
    const middle = P3([mix(low[0], goal[0], 0.45), goal[1] - 34], 0.25);
    const feet = (one) => (farMoves ? [high, one] : [one, high]);
    list.push([at + 0.3, state(over(high[0] - 20, high[1], 30), ...feet(middle), [0.16, 50, 0.3], [190, 60], [-90, 40], -0.3)]);
    list.push([at + 0.6, state(over(mix(high[0], goal[0], 0.5), mix(high[1], goal[1], 0.5), 40), ...feet(goal), [0.16, 60, 0.35], [214, 190], [-110, 50], -0.62)]);
    [low, high] = [high, goal];
    at += 0.62;
  }
  const top = LANDING;
  const [x1, x2] = [tread(6)[0] + 124, tread(6)[0] + 252];
  list.push([at + 0.3, state(over(high[0] + 24, top, 10), high, P3([high[0] + 40, top - 26], 0.2), [0.1, 20, 0.2], [110, -40], [-40, -20], -0.1)]);
  list.push([at + 0.62, state(over(x1 - 34, top, 10), P3([high[0] + 14, top], 0.45), P3([x1, top]), [0.08, 14, 0.2], [70, -66], [-60, -20], 0)]);
  list.push([at + 0.95, state(over(x1 + 24, top, 8), P3([x1 + 40, top - 24], 0.2), P3([x1, top]), [0.06, 10, 0.2], [60, -66], [-30, -30], 0.05)]);
  list.push([at + 1.3, state(over(x2 - 10, top, 6), P3([x2 - 16, top]), P3([x2 + 6, top]), [0.05, 6, 0.1], [90, -76], [10, -60], 0)]);
  list.push([at + 1.75, state(over(x2 - 10, top, 26), P3([x2 - 16, top]), P3([x2 + 6, top]), [0.2, 20, -0.2], [130, -132], [10, -60], 0)]); // sets it down
  list.push([at + 2.3, state(over(x2 - 10, top, 2), P3([x2 - 16, top]), P3([x2 + 6, top]), [0.03, 0, 0.35], [44, 10], [0, -62], 0)]);
  return { list, down: at + 1.75 };
}
/**
 * The station. go = when the suitcase starts to swing, bend 0..1 = you reach for the handle, waiter 0..1 = the other person has come up behind you, wait = they have followed to the foot of the stairs, warm 0..1, far = the train
 */
export function station(ctx, t, { go, bend, waiter, follow, warm, far, rise }) {
  morning(ctx, t, warm);
  train(ctx, far);
  if (rise > 0) { // your blue shadow gets up behind the stairs in the same rhythm, the key burns in it
    const y = mix(2150, 1236, rise);
    halo(ctx, 1110, y - 850, 720, '#ffd878', 0.55 * clamp(rise * 1.5 - 0.5), { grain: 0.35 });
    paged(ctx, (c) => {
      giantFront(c, 1110, y + 3 * Math.sin(t * 0.9), 1100, { t, pose: 'stand', up: clamp(rise * 1.2 - 0.2), key: clamp(rise * 1.6 - 0.6) * (0.93 + 0.07 * Math.sin(t * 1.7)), veins: 0, aura: 1 });
      const [kx, ky] = [1110, y - 850];
      const blue = c.createRadialGradient(kx, ky, 130, kx, ky, 620);
      blue.addColorStop(0, 'rgba(70,96,214,0)');
      blue.addColorStop(1, 'rgba(70,96,214,.62)');
      c.globalCompositeOperation = 'source-atop';
      c.fillStyle = blue;
      c.fillRect(-200, -200, 2400, 2800);
    });
  }
  stone(ctx);
  halo(ctx, ARCH.x + ARCH.w / 2, 330, 520, '#fff2c0', 0.5 + 0.3 * warm, { grain: 0.35 });
  // the other one, with a briefcase, waits
  if (waiter > 0) {
    const h = 452;
    const x = mix(-90, 440, 1 - (1 - waiter) ** 1.7) + 284 * s2(follow);
    const amp = clamp(4 * (1 - waiter)) + Math.sin(Math.PI * clamp(follow)) ** 0.5;
    blot(ctx, x - 40, STAIRS.y + 4, 170, 16, '#4a3f90', 0.55);
    personS(ctx, x, STAIRS.y + 2, h, { t, look: COMMUTER, hair: 'curl', ph: x / (STRIDE * h), amp: Math.min(1, amp), l: 0.3, r: 1, shade: 0.6, nod: 0.05 + 0.25 * follow });
    const swing = 18 * Math.min(1, amp) * Math.sin((TAU * x) / (STRIDE * h));
    briefcase(ctx, x + 14 + swing, STAIRS.y - 0.43 * h, 96);
  }
  if (t < go - 0.6) { // you at the foot of the stairs
    blot(ctx, START - 30, STAIRS.y + 4, 180, 16, '#4a3f90', 0.6);
    suitcase(ctx, START + 66, STAIRS.y, CASE, { handle: 0, lit: 0.7 });
    you(ctx, START, STAIRS.y, TALL, { t, yaw: 1, age: 60, stoop: mix(0.1, 0.3, bend), lean: 30 * bend, nod: mix(0.4, -0.35, bend), arms: { r: ['down', [150, -60, 388], bend], l: 'down' }, wind: 0.05, l: 0.3, r: 1, top: 0.7, shade: 0.55 });
    return;
  }
  const { list, down } = climbKeys(go);
  const [hx, hy, nx, ny, nr, fx, fy, fr, stoop, lean, nod, gf, gu, of, ou, rot] = posesAt(t, list);
  const low = Math.max(ny, fy);
  blot(ctx, Math.min(nx, fx) + 10, low + 3, 130, 12, '#4a3f90', 0.5);
  const put = t >= down;
  const standing = () => { const last = list.at(-2)[1]; const k = TALL / 1000; suitcase(ctx, last[0] + last[11] * k, LANDING, CASE, { handle: 0, lit: 0.8 }); };
  climber(ctx, t, { h: TALL, hip: [hx, hy + 1.2 * Math.sin(t * 1.8)], near: [nx, ny, nr], far: [fx, fy, fr], stoop, lean, nod, hand: [gf, gu], other: [of, ou], carry: put ? null : { rot, h: CASE }, front: 1 });
  if (put) standing();
  motes(ctx, t, { x: 760, y: 60, w: 1100, h: 780 }, 44, '#fff6cc', 1.4);
}
/** A briefcase, (x, y) = its grip */
function briefcase(c, x, y, w) {
  scaled(c, x, y, w / 100, (q) => {
    lineOf(q, [[-16, 14], [-12, 0], [12, 0], [16, 14]], [[7, '#4a2a4c']], { curved: true });
    const shell = (p) => p.roundRect(-50, 12, 100, 68, 8);
    body(q, shell, '#a8623c', fade(54, 10, -10, 50, '#ffe0a8', 0.8), rim(shell, '#5a2f4c', 7, 0.5));
    lineOf(q, [[-49, 38], [49, 38]], [[4, '#5a2f4c', 0.7]]);
    form(q, (p) => p.roundRect(-8, 32, 16, 13, 2), '#ffd070');
  });
}

// ── S.72 ──
export const GRIP = { x: 1010, y: 470 }; // the middle of the handle in the picture
const REACH = { yaw: 214, pitch: 10, roll: 184, look: LOOK.yellow, l: 0.3, r: 1, top: 0.5, shade: 0.7, sleeve: 50 };
/** Your hand closes around the handle: come 0..1 = it comes down, close 0..1 = the fingers go round, lift = px it rises */
export function gripShot(ctx, t, { come, close, lift }) {
  scenery(ctx, 'grip ground', (c) => {
    lay(c, 1560, 260, 1150, [[0, '#6a6abc'], [0.3, '#a48fd0'], [0.55, '#e8b0b8'], [0.78, '#ffd09c'], [1, '#fff6d0']], { base: 0.16, seed: 305 });
    // the stairs behind, very large and out of focus
    for (let i = 0; i < 6; i++) form(c, [[1180 + i * 190, 900 - i * 120], [2060, 900 - i * 120], [2060, 1210], [1180 + i * 190, 1210]], ['#a88cc4', '#b89ac8'][i % 2], fade(1180 + i * 190, 900 - i * 120, 1300 + i * 190, 1100 - i * 120, '#ffe0b8', 0.75));
    form(c, [[-140, 1010], [2060, 1010], [2060, 1210], [-140, 1210]], '#8f7ab8');
  }, [1560, 260, 1500, 0.12, 0.6]);
  motes(ctx, t, { x: 100, y: 60, w: 1700, h: 700 }, 26, '#fff6cc', 2.2);
  const dy = -lift;
  const size = 640;
  const pose_ = mixPose(POSE.reach, POSE.hook, s2(close));
  const options = { ...REACH, pose: pose_, t, grip: { ...POSE.hook.grip } };
  const at = [GRIP.x - 160 * (1 - s2(come)), GRIP.y + dy - 330 * (1 - s2(come))];
  const place = aim(at, 'grip', size, options);
  const elbow = [at[0] - 520, at[1] - 1300];
  // the shell of the suitcase from close up
  const shell = (q) => q.roundRect(GRIP.x - 500, GRIP.y + 118 + dy, 1000, 1200, 130);
  body(ctx, shell, '#2a4fb0', fade(GRIP.x + 560, GRIP.y, GRIP.x - 200, GRIP.y + 640, '#ffcf9a', 0.75), fade(GRIP.x - 540, GRIP.y + 900, GRIP.x, GRIP.y + 300, '#121c58', 0.8), rim(shell, '#ffd7a0', 34, 0.8, { fall: 1 }));
  for (const px of [-300, -100, 100, 300]) form(ctx, (q) => q.roundRect(GRIP.x + px - 38, GRIP.y + 230 + dy, 76, 1000, 38), '#1b3482', fade(GRIP.x + px + 44, 0, GRIP.x + px - 40, 0, '#ffc890', 0.7));
  for (const px of [-300, 300]) { form(ctx, (q) => q.roundRect(GRIP.x + px - 62, GRIP.y + 98 + dy, 124, 52, 16), '#c98a34', fade(GRIP.x + px + 60, GRIP.y + 90, GRIP.x + px - 30, GRIP.y + 150, '#ffe6a0', 0.9)); }
  hand(ctx, ...place, size, { ...options, elbow, only: 'behind' });
  const w = 300;
  for (const [wide, colour, shift] of [[78, '#0f1748', 0], [58, '#2b3f9c', -5]]) lineOf(ctx, [[GRIP.x - w, GRIP.y + 128 + dy], [GRIP.x - w * 0.86, GRIP.y + 30 + dy + shift], [GRIP.x - w * 0.5, GRIP.y + dy + shift], [GRIP.x + w * 0.5, GRIP.y + dy + shift], [GRIP.x + w * 0.86, GRIP.y + 30 + dy + shift], [GRIP.x + w, GRIP.y + 128 + dy]], [[wide, colour]], { curved: true });
  lineOf(ctx, [[GRIP.x - w * 0.7, GRIP.y - 8 + dy], [GRIP.x - w * 0.4, GRIP.y - 20 + dy], [GRIP.x + w * 0.5, GRIP.y - 20 + dy], [GRIP.x + w * 0.86, GRIP.y + 8 + dy]], [[12, '#ffd8a0', 0.9]], { curved: true });
  hand(ctx, ...place, size, { ...options, elbow, only: 'before' });
}
