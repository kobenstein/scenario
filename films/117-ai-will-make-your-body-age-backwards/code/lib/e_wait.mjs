// 6.01 to 6.03: the candle under the spirit level, the waiting room whose walls close from twenty chairs to two, and the man in its door.
import { art, circlePts, clamp, dress, form, halo, H, limb, memo, mix, P, personF, plate, prng, type, W } from '../../../../bausatz/index.mjs';
import { aim, board, hand, makeThing, POSE, space } from '../../../../bausatz/hands.mjs';
import { dog, MATT } from './e_dog.mjs';
import { faded, lineOf, near, smooth } from './e_kit.mjs';
import { theCandle } from './e_winter.mjs';
import { body, candle, fade, rim } from './signs.mjs';

const SLATESTOPS = [[0, '#1c2048'], [0.35, '#3c4274'], [0.7, '#7a7ca6'], [1, '#d5cedb']];
// ── 6.01 ──
const sober = () => memo('e sober', () => plate(W + 240, H + 240, (x, y) => 0.12 + 0.8 * near(x - 120, y - 120, 640, 300, 1150, 0.9, 1.1), SLATESTOPS, { grain: 0.26, seed: 131 }));
const BAR = 1500; // length of the level in units of the hand
const level = makeThing({ long: BAR }, (c, { tilt, turn, light, shade }) => board(c, space({ tilt, turn }), [BAR, 250, 90], { corner: 30, colours: ['#d99a3c', '#fff0b8', '#6d3f1e'], light, shade }));
/** come 0..1 = the level is brought to the band · off = radians it still leans · bubble −1..1 = place of the bubble in its glass */
export function levelAtCandle(ctx, t, { come, off, bubble }) {
  ctx.drawImage(sober(), -120, -120);
  form(ctx, [[-120, 1010], [W + 120, 1010], [W + 120, 1200], [-120, 1200]], '#2a2c5c', fade(700, 1010, 1300, 1120, '#7a7ca6', 0.6));
  theCandle(ctx, t);
  if (come <= 0) return;
  const size = 470;
  const at = [mix(1980, 1352, come), mix(720, 560, come)];
  const options = { look: dress('slate', 'light'), pose: POSE.grip, yaw: 180, roll: -107 + (off * 180) / Math.PI, l: 0.5, r: 0.6, top: 0.8 };
  hand(ctx, ...aim(at, 'grip', size, options), size, { ...options, elbow: [at[0] + 1500, at[1] + 420], holds: level.held() });
  // the two glasses with their bubbles, on the face of the level
  ctx.save();
  ctx.translate(...at);
  ctx.rotate(off);
  for (const y of [-232, 236]) {
    const glass = (c) => c.roundRect(-27, y - 66, 54, 132, 27);
    form(ctx, (c) => c.roundRect(-38, y - 78, 76, 156, 34), '#6d3f1e');
    body(ctx, glass, '#d8e87a', fade(-26, y - 60, 30, y + 40, '#fbffd8', 0.9), rim(glass, '#7a8a2c', 7, 0.6));
    for (const line of [-24, 24]) lineOf(ctx, [[-26, y + line], [26, y + line]], [[4, '#3a2a5e']]);
    form(ctx, (c) => c.ellipse(0, y + 36 * bubble, 17, 19, 0, 0, 7), '#fdffef', fade(12, y + 36 * bubble + 14, -6, y + 36 * bubble - 8, '#b8cc5a', 0.7));
  }
  ctx.restore();
}

// ── 6.02, 6.03 ──
export const CHAIRS = 20;
const PLACE = 92; // px from chair to chair
export const chairX = (i) => 960 + (i - (CHAIRS - 1) / 2) * PLACE;
const FLOOR = 890;
const ROOM = { rail: 640 };
const LOOKS = memo('e waiting looks', () => {
  const coats = ['slate', 'plum', 'indigo', ['#3a5a8f', '#d8e4ff', '#1c2f5c'], ['#8a5a8c', '#ffd9c0', '#472a56'], ['#4f7a8f', '#e0f0e8', '#264a60']];
  const skins = ['light', 'brown', 'tan', 'deep'];
  const hairs = ['#171233', '#5a3524', '#8d8a9c', '#2a1a2e', '#d8d0e0'];
  return Array.from({ length: CHAIRS }, (_, i) => ({ look: dress(coats[(i * 5) % 6], skins[(i * 3) % 4], { hair: hairs[(i * 2) % 5] }), hair: ['short', 'bob', 'bun', 'curl'][(i * 7) % 4] }));
});
const waitWall = () => art('e waiting wall', W + 240, H + 240, (c) => {
  c.drawImage(plate(W + 240, H + 240, (x, y) => 0.18 + 0.78 * near(x - 120, y - 120, 960, 300, 1150, 0.75, 1.1), SLATESTOPS, { grain: 0.28, seed: 133 }), 0, 0);
  c.translate(120, 120);
  form(c, [[-120, FLOOR - 40], [W + 120, FLOOR - 40], [W + 120, 1200], [-120, 1200]], '#343768', fade(960, FLOOR - 40, 700, 1160, '#8f88ae', 0.7));
  form(c, [[-120, ROOM.rail], [W + 120, ROOM.rail], [W + 120, ROOM.rail + 16], [-120, ROOM.rail + 16]], '#6a5a8c', fade(960, 0, 200, 0, '#e8cdbc', 0.7));
}, 1);
/** One person on a chair, seen from the front. live = drawn anew for every frame, for the two the camera comes close to; the others are pictures that sway */
function waiting(c, i, t, live) {
  const x = chairX(i);
  const back = (q) => { q.moveTo(x - 41, 760); q.lineTo(x - 41, 572); q.quadraticCurveTo(x - 41, 536, x, 534); q.quadraticCurveTo(x + 41, 536, x + 41, 572); q.lineTo(x + 41, 760); q.closePath(); };
  body(c, back, '#c98a72', fade(x + 44, 540, x - 34, 700, '#ffe2bc', 0.75), rim(back, '#6a3a5c', 6, 0.7, { fall: 1 }));
  for (const px of [-38, 30]) form(c, [[x + px, 748], [x + px + 8, 748], [x + px + 8, FLOOR + 4], [x + px, FLOOR + 4]], '#7a4a6c', fade(x + px + 8, 0, x + px, 0, '#ffe2bc', 0.6));
  const { look, hair } = LOOKS[i];
  const tap = Math.sin(t * (2.1 + (i % 4) * 0.5) + i * 2);
  const person = (q, px, py, moving) => personF(q, px, py, 405, { t: moving ? t + i * 1.3 : i, look, hair, sit: 1, arms: 'down', nod: -0.25 + (moving ? 0.12 * tap : 0), turn: moving ? 0.5 * Math.sin(t * 0.7 + i * 1.9) : 0.5 * Math.sin(i * 1.9), l: 0.5, r: 0.5, shade: 0.55 });
  if (live) person(c, x, FLOOR + 6, true);
  else {
    c.save();
    c.translate(x, FLOOR + 6);
    c.rotate(0.012 * tap);
    c.scale(1, 1 + 0.008 * Math.sin(t * 2 + i));
    c.drawImage(art(`e waiter ${i}`, 220, 440, (q) => person(q, 110, 430, false)), -110, -430);
    c.restore();
  }
}
/** The candle clock on the wall */
function wallClock(c, t, calm) {
  body(c, (q) => q.roundRect(884, 498, 152, 22, 8), '#6a4a72', fade(960, 498, 960, 522, '#ffd9a8', 0.8));
  halo(c, 960, 260, 360, '#ffd58a', 0.55 + 0.2 * calm, { grain: 0.35 });
  candle(c, 948, 498, 330, { t, age: 44, wide: 0.24, lit: 1, run: 0.3, band: 1, side: 1, gap: 0.02, flameSize: 0.2, glow: 2.2, puddle: 0.6 });
}
const panelArt = () => art('e sliding wall', 1300, H + 240, (c) => { // the right one, its inner edge at x = 0
  c.drawImage(plate(1300, H + 240, (x, y) => 0.75 * Math.exp(-x / 620) + 0.2 * (1 - y / 1500) + 0.08, [[0, '#28225a'], [0.4, '#4c3d7c'], [0.75, '#8a6894'], [1, '#d9aea8']], { grain: 0.3, seed: 137 }), 0, 0);
  for (let i = 1; i < 6; i++) form(c, [[i * 210, 0], [i * 210 + 5, 0], [i * 210 + 5, H + 240], [i * 210, H + 240]], '#2f2766');
  form(c, [[0, 0], [30, 0], [30, H + 240], [0, H + 240]], '#efd3c0', fade(0, 0, 32, 0, '#a07898', 0.7));
  form(c, [[30, FLOOR + 96], [1300, FLOOR + 96], [1300, FLOOR + 130], [30, FLOOR + 130]], '#2f2766', fade(30, 0, 700, 0, '#b98a9c', 0.6));
}, 1);
/** Two walls that leave the gap from left to right open, drawn over the page */
export function walls(ctx, left, right) {
  if (right < W + 60) { form(ctx, [[right - 46, -20], [right, -20], [right, H + 20], [right - 46, H + 20]], null, fade(right, 0, right - 60, 0, '#1a1442', 0.5)); ctx.drawImage(panelArt(), right, -120); }
  if (left > -60) { form(ctx, [[left, -20], [left + 46, -20], [left + 46, H + 20], [left, H + 20]], null, fade(left, 0, left + 60, 0, '#1a1442', 0.5)); ctx.save(); ctx.translate(left, 0); ctx.scale(-1, 1); ctx.drawImage(panelArt(), 0, -120); ctx.restore(); }
}
/** Half the width of the gap that is left for two chairs; 1.4 times as large it is GAP */
export const NARROW = 236;
/** The room. seated(i) 0..1 = person i is there, calm 0..1 the clock · the walls are drawn by walls() */
export function waitingRoom(c, t, { seated = () => 1, calm = 0, from = 0, to = CHAIRS - 1 }) {
  c.drawImage(waitWall(), -120, -120);
  wallClock(c, t, calm);
  form(c, (q) => q.ellipse(960, FLOOR + 10, 960, 22, 0, 0, 7), 'rgba(40,26,80,.28)');
  for (let i = from; i <= to; i++) faded(c, seated(i), (q) => waiting(q, i, t, Math.abs(i - 9.5) < 1));
}
/** What the two walls say: 2 on the left, instead of 20 on the right, both 0..1 */
export function wallWords(ctx, two, twenty, struck) {
  if (two > 0) { type(ctx, '2', 318, 470 + 20 * (1 - two), { size: 420, align: 'center', color: '#fff3d8', a: two }); type(ctx, 'YEARS', 318, 580, { size: 64, font: 'sans', weight: 700, sp: 12, align: 'center', color: '#fff3d8', a: two }); }
  if (twenty > 0) {
    type(ctx, '20', 1604, 470 + 20 * (1 - twenty), { size: 420, align: 'center', color: '#b7a0d0', a: twenty });
    type(ctx, 'YEARS', 1604, 580, { size: 64, font: 'sans', weight: 700, sp: 12, align: 'center', color: '#b7a0d0', a: twenty });
    if (struck > 0) lineOf(ctx, [[1392, 420], [mix(1392, 1816, struck), mix(420, 268, struck)]], [[20, '#fff3d8', twenty]]);
  }
}

// ── 6.03 ──
export const GAP = [960 - 330, 960 + 330]; // the door opening on the page
const LEAVES = memo('e leaves', () => { const random = prng(29); return Array.from({ length: 46 }, () => [random(), random(), random(), random()]); });
const outdoors = () => art('e outdoors', W + 240, H + 240, (c) => {
  c.drawImage(plate(W + 240, H + 240, (x, y) => 0.25 + 0.75 * near(x - 120, y - 120, 1040, 420, 760, 0.9, 1.1), [[0, '#5a4690'], [0.35, '#a87498'], [0.7, '#f0ae84'], [1, '#ffe0ac']], { grain: 0.26, seed: 139 }), 0, 0);
  c.translate(120, 120);
  form(c, smooth([[-120, 1200, 1], [-120, 800], [500, 760], [900, 800], [1500, 740], [2040, 790, 1], [2040, 1200, 1]]), '#b08aa8', fade(1100, 740, 900, 1000, '#ffe0b4', 0.7));
  form(c, [[-120, 900], [2040, 900], [2040, 1200], [-120, 1200]], '#8f7099', fade(1000, 900, 900, 1130, '#f7cfa8', 0.8));
}, 1);
/** Matt in the door against the wind. open 0..1 = the two leaves of the door · come 0..1 = his steps to us · wind = strength */
export function manInDoor(ctx, t, { open, come, wind = 1 }) {
  ctx.drawImage(outdoors(), -120, -120);
  for (const [px, h, bend] of [[720, 420, 70], [1230, 520, 84]]) { // young trees bend in the wind
    const sway = (bend + 16 * Math.sin(t * 5 + px)) * wind;
    const at = (a) => [px - sway * a * a * 1.1, 886 - h * 0.86 * a];
    body(ctx, limb([at(0), at(0.35), at(0.62), at(0.86)], [15, 12, 9, 5], 20), '#5a3f6c', fade(px + 16, 0, px - 20, 0, '#e8a888', 0.6));
    for (const [a, dx, r] of [[0.58, 74, 62], [0.66, -58, 66], [0.8, 66, 70], [0.86, -40, 76], [1, 18, 74]]) { // one round crown that leans away from the wind
      const [cx, cy] = [at(a)[0] + dx - 10 * Math.sin(t * 6 + a * 9) * wind, at(a)[1]];
      body(ctx, (q) => q.ellipse(cx, cy, r * 1.12, r * 0.92, 0.25, 0, 7), a > 0.75 ? '#d98a5c' : '#b8626a', fade(cx + r, cy - r, cx - r * 0.5, cy + r * 0.5, '#ffdf9c', 0.75), fade(cx - r, cy + r, cx + r * 0.1, cy, '#6a3a6c', 0.5));
    }
  }
  const h = mix(700, 800, come);
  const y = mix(925, 985, come);
  form(ctx, [[850, y], [1040, y], [760, 1200], [420, 1200]], null, fade(950, y, 700, 1160, '#4a3470', 0.6));
  const beside = () => dog(ctx, 1052, y + 22, h * 0.42, { t, ph: come * 1.3, amp: 0.5 * Math.sin(Math.PI * clamp(come)), nod: 0.1, wag: 0.7, wind, side: 1, flip: true });
  personF(ctx, 870, y, h, { t, look: MATT, hair: 'short', wind: 0.75 * wind + 0.2 * Math.sin(t * 7) * wind, lean: 16 * wind, ph: come * 1.4, amp: 0.7 * Math.sin(Math.PI * clamp(come)), arms: 'pocket', nod: -0.05, l: 0.4, r: 1, shade: 0.6 });
  beside();
  for (const [a, b, d, e] of LEAVES) { // leaves fly past, a few of them close to us
    const u = (((a - t * (0.35 + 0.3 * d) * wind) % 1) + 1) % 1;
    const [x, ly] = [500 + u * 950, 120 + b * 820 + 60 * Math.sin(t * 3 + e * 9) - 120 * u];
    const s = 9 + 17 * d * d;
    ctx.save();
    ctx.translate(x, ly);
    ctx.rotate(t * (3 + 4 * e) + e * 7);
    form(ctx, smooth([[-s, 0, 1], [0, -s * 0.5], [s, 0, 1], [0, s * 0.5]]), ['#d9743c', '#e9a24a', '#a8567c'][Math.floor(e * 3)]);
    ctx.restore();
  }
  doorLeaves(ctx, open);
}
/** The two leaves of the door in GAP, open 0..1: they swing towards us */
export function doorLeaves(ctx, open) {
  if (open < 1) for (const side of [-1, 1]) { // the leaves of the door swing towards us
    const hinge = side < 0 ? GAP[0] : GAP[1];
    const wide = 330 * (1 - open);
    const over = 60 * Math.sin((Math.PI / 2) * open);
    const leafShape = [[hinge, -20], [hinge - side * wide, -20 - over], [hinge - side * wide, H + 20 + over], [hinge, H + 20]];
    body(ctx, leafShape, '#6e5694', fade(hinge - side * wide, 0, hinge, 0, '#c795a0', 0.75), rim(leafShape, '#28225a', 12, 0.7, { fall: 1 }));
    if (wide > 60) body(ctx, circlePts(hinge - side * (wide - 40), 590, 17, 30), P.g3, fade(hinge, 570, hinge - side * wide, 610, P.g0, 0.7));
  }
}
