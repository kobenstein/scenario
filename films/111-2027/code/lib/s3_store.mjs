// 3.22 and 3.23 · A store in San Francisco whose boss is a machine. The house on the steep street, the room behind its window, and the things in it that later pictures need again.
import {
  art, blob, circlePts, clamp, form, H, halo, limb, lin, memo, mix, mixHex, P, plate, prng, rgba, s2, scaled, sh, W, withUnit, xo,
} from '../../../../bausatz/index.mjs';
import { spin, turbine } from './machine.mjs';
import { smooth, timesOf } from './passage.mjs';
import { firstOnes, landingPlan, trackAt, wheel, wheelOnScreen } from './s3_firstones.mjs';
import { clipped, type } from './s3_teile.mjs';

/** The window of the store on the screen of 3.22, and how small the room behind it is there */
export const PANE = { x: 624, y: 262, wide: 800, high: 450, size: 800 / W };
/** The disc in the room, in px of the room (1920 × 1080) */
export const LUNA = { x: 830, y: 366, r: 208 };
/** The hook with Kaia's apron, px of the room */
export const HOOK = { x: 1500, y: 262 };
/** All three hooks of the rail, their x */
export const HOOKS = [1322, HOOK.x, 1678];

/** When what happens in 3.22 and 3.23 */
export function storePlan(s) {
  const own = s.id === '3.22';
  const a = own ? s.a : s.r('3.22');
  const w = (word, nth = 0) => s.T.G(word, nth, a);
  return { a, boss: w('boss'), machine: w('machine'), near: s.r('3.23') - 0.42, luna: w('luna'), staff: w('staff'), end: s.r('3.24') };
}

// ── things that stand in a store ──
const WOOD = ['#6b4a86', '#c08bb0', '#2f1f58'];
/** One row of goods on a board, from x0 to x1 with their feet at y. light = [x, y] where the light comes from, lit = its colour, high = how high they are at most */
export function goods(c, x0, x1, y, seed, { light = [LUNA.x, LUNA.y], lit = P.c1, high = 104, tones = ['#5b4796', '#7a5aa6', '#453a86', '#8f6aa6', '#3d3478'], shade = '#1d1548' } = {}) {
  const random = prng(seed);
  let x = x0;
  while (x < x1 - 26) {
    const kind = Math.floor(random() * 7);
    const h = high * (0.55 + 0.45 * random());
    const w = Math.min(x1 - x, [46, 60, 74, 40, 84, 52, 96][kind] * (high / 104) * (0.85 + 0.3 * random()));
    const m = x + w / 2;
    const tone = tones[Math.floor(random() * tones.length)];
    const from = Math.sign(light[0] - m) || 1;
    const steps = [sh(m - from * w * 0.6, 0, m + from * w * 0.1, 0, shade, 0.9), sh(m + from * w * 0.62, y - h, m + from * w * 0.12, y - h * 0.7, lit, 0.85)];
    if (kind === 0) { // a bottle
      form(c, (q) => blob(q, [[x + w * 0.1, y, 1], [x + w * 0.08, y - h * 0.58], [m - w * 0.13, y - h * 0.76], [m - w * 0.13, y - h, 1], [m + w * 0.13, y - h, 1], [m + w * 0.13, y - h * 0.76], [x + w * 0.92, y - h * 0.58], [x + w * 0.9, y, 1]]), tone, ...steps);
      form(c, (q) => q.rect(x + w * 0.1, y - h * 0.45, w * 0.8, h * 0.24), rgba('#f3e2dc', 0.75));
    } else if (kind === 1) { // a jar with a lid
      form(c, (q) => q.roundRect(x, y - h * 0.72, w, h * 0.72, 9), tone, ...steps);
      form(c, (q) => q.roundRect(x + 5, y - h * 0.84, w - 10, h * 0.14, 4), '#e0b277', sh(m - from * w * 0.5, 0, m, 0, '#6a3f66', 0.8));
      form(c, (q) => q.roundRect(x + w * 0.18, y - h * 0.5, w * 0.64, h * 0.26, 3), rgba('#f3e2dc', 0.8));
    } else if (kind === 2) { // books
      let bx = x;
      for (let i = 0; i < 4; i++) {
        const bw = w / 4 - 1.5;
        const bh = h * (0.66 + 0.3 * random());
        form(c, (q) => q.rect(bx, y - bh, bw, bh), tones[Math.floor(random() * tones.length)], sh(bx - from * 4, 0, bx + bw * 0.5, 0, shade, 0.7), sh(0, y - bh - 2, 0, y - bh + 10, lit, 0.6));
        form(c, (q) => q.rect(bx, y - bh * 0.82, bw, 4), rgba('#f0c98a', 0.8));
        bx += bw + 1.5;
      }
    } else if (kind === 3) { // a candle
      form(c, (q) => q.roundRect(x, y - h * 0.62, w, h * 0.62, 5), '#e9d3dc', sh(m - from * w * 0.6, 0, m, 0, '#6a4f96', 0.85), sh(m + from * w * 0.6, 0, m + from * w * 0.1, 0, lit, 0.7));
      form(c, limb([[m, y - h * 0.62], [m + 1, y - h * 0.72]], [1.6, 1.2]), '#2a1b4c');
    } else if (kind === 4) { // a plant
      for (let i = 0; i < 7; i++) {
        const angle = -Math.PI / 2 + (i - 3) * 0.32 + 0.1 * (random() - 0.5);
        const tip = [m + Math.cos(angle) * h * 0.62, y - h * 0.36 + Math.sin(angle) * h * 0.62];
        form(c, limb([[m, y - h * 0.34], [mix(m, tip[0], 0.55), mix(y - h * 0.34, tip[1], 0.55)], tip], [3, 9 * (high / 104), 1]), '#3f7f8a', sh(m - from * 40, 0, m + from * 10, 0, '#17305c', 0.8), sh(m + from * 60, 0, m + from * 5, 0, lit, 0.7));
      }
      form(c, [[m - w * 0.26, y - h * 0.4], [m + w * 0.26, y - h * 0.4], [m + w * 0.19, y], [m - w * 0.19, y]], '#c9886f', sh(m - from * w * 0.3, 0, m, 0, '#5a3264', 0.85));
    } else if (kind === 5) { // a tin
      form(c, (q) => q.roundRect(x, y - h * 0.56, w, h * 0.56, 4), tone, ...steps);
      form(c, (q) => q.ellipse(m, y - h * 0.3, w * 0.27, w * 0.27, 0, 0, 7), rgba('#f3e2dc', 0.8));
    } else { // a box
      form(c, (q) => q.rect(x, y - h * 0.5, w, h * 0.5), tone, ...steps);
      form(c, (q) => q.rect(m - 5, y - h * 0.5, 10, h * 0.5), rgba('#f0c98a', 0.7));
    }
    x += w + 7 + 12 * random();
  }
}
/** A board on the wall with goods on it */
function board(c, x0, x1, y, seed, options) {
  form(c, [[x0 + 14, y + 16], [x1 + 14, y + 16], [x1 + 34, y + 58], [x0 + 34, y + 58]], rgba('#150f3a', 0.5)); // its shadow
  goods(c, x0 + 14, x1 - 10, y, seed, options);
  form(c, (q) => q.rect(x0, y, x1 - x0, 17), WOOD[0], sh(0, y + 20, 0, y + 4, WOOD[2], 0.8), sh(options?.from ?? LUNA.x, 0, (options?.from ?? LUNA.x) + (x0 > LUNA.x ? 620 : -620), 0, P.c1, 0.75));
}
/** An old cash register, (x, y) = middle of its foot, k = size */
export function register(c, x, y, k, { light = 1 } = {}) {
  scaled(c, x, y, k, (q) => {
    form(q, (p) => p.roundRect(-164, -46, 328, 46, 6), '#8d5f3f', sh(0, 0, 0, -40, '#3a1f4c', 0.8), sh(0, -50, 0, -30, '#9fe6f2', 0.5 * light));
    form(q, (p) => p.rect(-16, -30, 32, 9), '#f6d487');
    form(q, (p) => blob(p, [[-146, -44, 1], [-140, -118], [-112, -176], [-60, -196], [60, -196], [112, -176], [140, -118], [146, -44, 1]]), '#d99a45', sh(0, -34, 0, -120, '#6e3548', 0.9), sh(0, -210, 0, -150, '#cff4f4', 0.8 * light));
    form(q, (p) => p.roundRect(-92, -254, 184, 66, 10), '#d99a45', sh(100, -190, 0, -230, '#6e3548', 0.8), sh(0, -262, 0, -236, '#cff4f4', 0.9 * light));
    form(q, (p) => p.roundRect(-78, -243, 156, 44, 5), '#211650', sh(0, -243, 0, -215, '#5a4ab0', 0.7));
    for (let row = 0; row < 4; row++) for (let i = 0; i < 6 - (row === 3 ? 1 : 0); i++) {
      const [px, py] = [-90 + i * 36 + (row === 3 ? 18 : 0), -158 + row * 27];
      form(q, circlePts(px, py + 3, 12, 20), '#4a2646');
      form(q, circlePts(px, py, 11, 20), '#fbeedd', sh(px + 8, py + 10, px, py, '#a9849c', 0.8));
    }
    form(q, limb([[150, -96], [196, -126]], [7, 6]), '#c08440');
    form(q, circlePts(200, -130, 15, 24), '#2a1b55', sh(186, -146, 200, -130, '#8f86d8', 0.8));
  });
}
/** The cream apron, hanging from a hook at (x, y), h = its length. swing in radians, fold 0..1 = how much it falls together */
export function apron(c, x, y, h, { swing = 0, lit = '#ffffff', shade = '#8d78b8', from = -1 } = {}) {
  scaled(c, x, y, h / 1000, (q) => {
    form(q, limb([[0, -6], [-52, 70], [-92, 190]], [9, 9, 9]), '#d8c6da', sh(20, 0, -60, 0, shade, 0.6));
    form(q, limb([[0, -6], [52, 70], [92, 190]], [9, 9, 9]), '#d8c6da', sh(-20, 0, 60, 0, shade, 0.6));
    const cut = [[-110, 178, 1], [0, 206], [110, 178, 1], [128, 330], [214, 420], [236, 700], [222, 985], [120, 1004], [40, 978], [-46, 1004], [-140, 980], [-226, 996], [-238, 700], [-214, 420], [-128, 330]];
    form(q, (p) => blob(p, cut), '#eddccb', sh(-from * 262, 0, from * 60, 0, shade, 0.85), sh(from * 262, 0, from * 150, 0, lit, 0.9), sh(0, 1020, 0, 620, shade, 0.55));
    for (const [px, top, low, a] of [[-96, 470, 990, 0.6], [26, 430, 980, 0.5], [132, 520, 992, 0.55]]) form(q, limb([[px * 0.7, top], [px, (top + low) / 2], [px * 1.12, low]], [2, 12, 17]), rgba(shade, a * 0.8), sh(px - from * 22, 0, px + from * 4, 0, '#6b5898', 0.5));
    form(q, limb([[-206, 432], [0, 452], [206, 432]], [7, 7, 7]), '#d8c6da', sh(0, 470, 0, 436, shade, 0.7));
    form(q, limb([[204, 432], [262, 560], [250, 700]], [6, 7, 4]), '#e2d2dc', sh(from * -300, 0, 230, 0, shade, 0.5));
    form(q, (p) => p.roundRect(-104, 560, 208, 170, 16), '#efe0d8', sh(0, 740, 0, 600, shade, 0.55));
    form(q, (p) => p.rect(-104, 560, 208, 12), rgba(shade, 0.7));
  }, swing);
}
/**
 * A name tag, (x, y) = its middle, wide = its width in px. pin 0..1 = 0: it is still on its way … 1: it is in, then it swings. text = [name, what she is]
 */
export function nameTag(ctx, x, y, wide, [name, role], { swing = 0, light = 1, gold = 1, cast = 1 } = {}) {
  const k = wide / 460;
  scaled(ctx, x, y, k, (c) => {
    c.translate(0, -52);
    c.rotate(swing);
    c.translate(0, 52);
    if (cast > 0) form(c, (q) => q.roundRect(-226, -46, 460, 116, 18), rgba('#120c38', 0.5 * cast));
    form(c, (q) => q.roundRect(-230, -58, 460, 116, 18), '#e2a441', sh(230, 60, -40, -30, '#8a4a50', 0.8), sh(-230, -60, -60, 0, '#fff0c0', 0.8));
    form(c, (q) => q.roundRect(-219, -47, 438, 94, 11), '#fdf4e4', sh(240, 70, 40, -10, '#b9a4cc', 0.7 * light), sh(-230, -60, -80, 10, '#ffffff', 0.9));
    type(c, `${name} · ${role}`, 0, 22, { size: 58, font: 'sans', weight: 700, sp: 2.4, align: 'center', color: '#241a5e' });
    form(c, circlePts(0, -58, 13, 24), '#e2a441', sh(10, -46, -3, -62, '#8a4a50', 0.9), sh(-10, -70, 0, -58, '#fff6da', gold));
  });
}

// ── the room ──
/** In 3.34 and 3.35 one sees more of it: the counter ends at WIDE.counter, to the right of it are the floor (its far edge at y = WIDE.floor) and the door. The wide room goes to x = WIDE.right and down to y = WIDE.low */
export const WIDE = { right: 3230, low: 1420, floor: 930, counter: 1500, door: [2430, 2800] };
/** Its wall, shelves and counter without the disc, 1920 × 1080. Once small for the window, once in full size, once wide */
const room = (density, { right, low } = { right: W + 60, low: H + 45 }) => art(`store room ${density} ${right}`, right + 60, low + 45, (c) => {
  c.translate(60, 45);
  form(c, (q) => q.rect(-60, -45, right + 60, low + 45), '#46327c', sh(W + 60, 0, W * 0.55, 0, '#c87f9a', 0.55), sh(-60, H, W * 0.3, H * 0.4, '#1c1448', 0.95), sh(0, -60, 0, 330, '#221950', 0.8));
  for (let x = -40; x < right; x += 116) form(c, (q) => q.rect(x, -45, 5, H), rgba('#1c1448', 0.55), sh(x + 14, 0, x, 0, '#8f6fb8', 0.3));
  halo(c, LUNA.x, LUNA.y, 900, '#35b9dc', 0.62, { op: 'source-atop', grain: 0.55 });
  halo(c, LUNA.x, LUNA.y, 480, '#9ff0ff', 0.55, { op: 'source-atop', grain: 0.4 });
  // the shelves
  form(c, (q) => q.rect(-60, -45, 18, 760), WOOD[2]);
  board(c, -60, 520, 132, 5, { high: 118 });
  board(c, -60, 478, 330, 11, { high: 122 });
  board(c, -60, 456, 530, 17, { high: 118 });
  board(c, 1180, 1980, 132, 23, { high: 112 });
  // the rail with its hooks
  form(c, (q) => q.roundRect(1236, HOOK.y - 22, 560, 40, 8), WOOD[0], sh(0, HOOK.y + 22, 0, HOOK.y - 4, WOOD[2], 0.85), sh(1200, 0, 1560, 0, P.c1, 0.6));
  for (const x of HOOKS) form(c, limb([[x, HOOK.y - 6], [x + 2, HOOK.y + 14], [x + 12, HOOK.y + 26], [x + 22, HOOK.y + 16]], [6, 6, 5, 4]), '#e2a441', sh(x + 24, HOOK.y + 30, x, HOOK.y, '#8a4a50', 0.7));
  if (right > W + 60) floorAndDoor(c);
}, density);
/** What lies to the right of the counter in the wide room: the floor, and the door with the evening behind it */
function floorAndDoor(c) {
  const { right, low, floor, door: [from, to] } = WIDE;
  // the door: frame, glass, the street behind it
  form(c, (q) => q.rect(from - 34, 150, to - from + 68, floor - 150), '#6a4a86', sh(to + 60, 0, from, 0, '#2f1f58', 0.6), sh(from - 60, 0, from, 0, '#ffc9b0', 0.6));
  form(c, (q) => q.rect(from, 184, to - from, floor - 184), '#33205c');
  clipped(c, (q) => q.rect(from + 22, 206, to - from - 44, floor - 300), (q) => {
    form(q, (p) => p.rect(from, 180, to - from, floor), '#e79aa6', sh(0, 200, 0, 560, '#ffdcae', 0.95), sh(0, floor - 60, 0, 600, '#6f4f9a', 0.85));
    for (const [x, y, w, tone] of [[from + 10, 470, 130, '#a06aa4'], [from + 126, 410, 116, '#8d5f9e'], [from + 238, 500, 140, '#a873a6']]) {
      form(q, (p) => p.rect(x, y, w, 500), tone, sh(0, 860, 0, y, '#5a3f8c', 0.7), sh(x - 20, 0, x + 50, 0, '#ffc9a8', 0.6));
      form(q, (p) => { for (let i = 0; i < 6; i++) p.rect(x + 22 + (i % 2) * 48, y + 34 + Math.floor(i / 2) * 82, 26, 44); }, rgba('#ffe0a4', 0.75));
    }
  });
  form(c, (q) => q.roundRect(from + 30, 560, 12, 150, 5), '#e2a441', sh(from + 46, 0, from + 32, 0, '#8a4a50', 0.8));
  form(c, (q) => q.rect(1380, floor - 40, from - 34 - 1380, 40), '#6a4a86', sh(0, floor, 0, floor - 34, '#2f1f58', 0.7));
  form(c, (q) => q.rect(to + 34, floor - 40, right - to, 40), '#6a4a86', sh(0, floor, 0, floor - 34, '#2f1f58', 0.7));
  // the floor: boards that run away from us. In front of the counter it begins further down
  clipped(c, (q) => { q.rect(1380, floor, right - 1380, low - floor); q.rect(-60, 1100, 1441, low - 1100); }, (q) => {
    form(q, (p) => p.rect(-60, floor, right + 60, low - floor), '#6e4c8c', sh(0, floor - 30, 0, floor + 190, '#33225e', 0.85), sh(right - 200, 0, 1900, 0, '#c87f9a', 0.45), sh(1180, 0, 1760, 0, '#241a55', 0.75));
    for (let i = -34; i < 44; i++) form(q, [[1960 + i * 58, floor], [1960 + i * 58 + 3, floor], [1960 + i * 118 + 8, low], [1960 + i * 118, low]], rgba('#241a55', 0.5));
    form(q, [[from + 10, floor], [to - 10, floor], [to - 330, low], [from - 460, low]], null, sh(0, floor - 60, 0, low - 60, '#ffc4a0', 0.75));
    form(q, [[-60, 1090], [1510, 1090], [1560, 1190], [-60, 1190]], rgba('#160e40', 0.55)); // the shadow of the counter
  });
}
const counter = (density, end = W + 60) => art(`store counter ${density} ${end}`, W + 120, 460, (c) => {
  c.translate(60, 40);
  if (end < W) { // its end, and the shadow it throws on the floor
    form(c, [[end, 420], [end + 84, 176], [end + 270, 214], [end + 180, 420]], rgba('#160e40', 0.5));
    form(c, [[end - 2, 60], [end + 84, 0], [end + 84, 190], [end - 2, 420]], '#3b2a6c', sh(end + 100, 0, end + 10, 0, '#c87f9a', 0.6), sh(0, 420, 0, 180, '#1c1448', 0.8));
    c.beginPath();
    c.moveTo(-60, -40);
    for (const [x, y] of [[end + 84, -40], [end + 84, 0], [end + 84, 22], [end, 79], [end, 420], [-60, 420]]) c.lineTo(x, y);
    c.clip();
  }
  form(c, (q) => q.rect(-60, 60, end === W + 60 ? W + 120 : end + 60, 400), '#5a3f82', sh(0, 440, 0, 90, '#1c1448', 0.95), sh(W, 0, W * 0.45, 0, '#d08a98', 0.5));
  for (let x = -20; x < W + 60; x += 214) if (end > W || x + 184 < end) form(c, (q) => q.roundRect(x, 116, 184, 290, 10), rgba('#241a55', 0.45), sh(x + 190, 0, x + 120, 0, '#a77fb8', 0.5));
  form(c, [[-60, 0], [W + 60, 0], [W + 60, 74], [-60, 74]], '#8a5f96', sh(0, 80, 0, 40, '#2f1f58', 0.8), sh(W, 0, W * 0.6, 0, '#f0a890', 0.6));
  halo(c, LUNA.x, 0, 560, '#8fe9fb', 0.85, { flat: 0.14, op: 'source-atop', grain: 0.4 });
  form(c, (q) => q.rect(-60, 70, W + 120, 9), rgba('#f3c4b0', 0.5), sh(0, 0, W * 0.5, 0, '#3a2668', 0.6));
}, density);
/** The plate on the counter: BOSS. (x, y) = middle of its lower edge */
function bossPlate(c, x, y, lit) {
  form(c, [[x - 214, y + 6], [x + 214, y + 6], [x + 250, y + 26], [x - 180, y + 26]], rgba('#120c38', 0.55));
  form(c, [[x - 206, y - 118], [x + 206, y - 118], [x + 222, y], [x - 222, y]], '#e2a441', sh(x + 240, y, x - 40, y - 60, '#8a4a50', 0.85), sh(x - 220, y - 130, x - 40, y - 60, '#fff0c0', 0.8));
  form(c, [[x - 192, y - 107], [x + 192, y - 107], [x + 206, y - 12], [x - 206, y - 12]], '#221650', sh(0, y - 110, 0, y - 60, '#5a4ab0', 0.6));
  if (lit > 0) halo(c, x, y - 58, 280, '#ffd27c', 0.55 * lit, { flat: 0.45 });
  type(c, 'BOSS', x, y - 24, { size: 100, font: 'sans', weight: 700, sp: 13, align: 'center', color: mixHex('#c9a06a', '#fff3cf', Math.round(lit * 16) / 16) });
}
/**
 * The room with its boss, 1920 × 1080. density = which painted size to take (share 0..1 between the small and the full one)
 * wide: the counter ends, and to the right of it one sees floor and door, as far as WIDE goes
 * boss 0..1 = light in the plate BOSS, disc = false leaves her out, tags = [luna, kaia] how far each tag is (null = not there), wake 0..1 = how fast and bright she is
 * sink = so many px lower than usual she hangs · light(c) draws light on the wall, behind everything that stands before it
 */
export function storeRoom(ctx, t, { full = 1, boss = 1, disc = true, wake = 1, tags = [null, null], plan = null, hung = true, wide = false, sink = 0, light = null } = {}) {
  const both = (picture, x, y, w, h) => {
    if (full < 1) ctx.drawImage(picture(PANE.size), x, y, w, h);
    if (full <= 0) return;
    ctx.save();
    ctx.globalAlpha *= full;
    ctx.drawImage(picture(1), x, y, w, h);
    ctx.restore();
  };
  if (wide) ctx.drawImage(room(1, WIDE), -60, -45);
  else both(room, -60, -45, W + 120, H + 90);
  light?.(ctx);
  if (hung) apron(ctx, HOOK.x + 12, HOOK.y + 14, 500, { swing: 0.012 * Math.sin(t * 1.1) + (tags[1] === null ? 0 : 0.05 * swingAfter(t, plan?.staff)), lit: '#c4f4fc', shade: '#7d5f9e' });
  if (disc) {
    const float = sink + 7 * Math.sin(t * 1.3);
    halo(ctx, LUNA.x, LUNA.y + float, LUNA.r * 1.9, P.c2, 0.6 * wake);
    turbine(ctx, LUNA.x, LUNA.y + float, LUNA.r, { turn: spin(t, -20, 1.1) + (plan ? spin(t, plan.machine - 0.1, 4.2, 0.8) : 4.2 * t), blur: 0.25 + 0.3 * wake, lit: 0.55 + 0.45 * wake, glow: 0.7 });
    if (tags[0] !== null) hang(ctx, t, LUNA.x - 16, LUNA.y + float + 128, 430, ['LUNA', 'BOSS'], plan?.luna);
  }
  if (wide) ctx.drawImage(counter(1, WIDE.counter), -60, 716);
  else both(counter, -60, 716, W + 120, 460);
  register(ctx, 1108, 782, 0.92);
  bossPlate(ctx, 470, 786, boss);
  if (tags[1] !== null) hang(ctx, t, HOOK.x + 12, HOOK.y + 14 + 268, 400, ['KAIA', 'STAFF'], plan?.staff);
}
/** How a tag swings after it was pinned on at `time`: −1 … 1, it dies away */
export const swingAfter = (t, time) => (time === undefined || t < time ? 0 : Math.exp(-(t - time) * 3.4) * Math.sin((t - time) * 14));
/** A tag that comes from the lower right and is pinned on at `time` */
function hang(ctx, t, x, y, wide, text, time) {
  const come = xo(lin(time - 0.3, time, t));
  if (t < time - 0.3) return;
  const press = t < time ? 0 : 0.06 * Math.exp(-(t - time) * 9);
  nameTag(ctx, mix(x + 640, x, come), mix(y + 560, y, come), wide * mix(1.5, 1, come) * (1 - press), text, { swing: mix(0.7, 0, come) + 0.2 * swingAfter(t, time) });
}

// ── the street ──
const SLOPE = 0.235; // how much it climbs to the right
const streetAt = (x) => 1126 - SLOPE * x;
const skyFog = () => memo('store skyFog', () => plate(W + 160, H + 160, (x, y) => {
  const near = Math.hypot((x - 300) * 0.5, y - 520) / 900;
  return clamp(0.35 * clamp((620 - y) / 620) + 0.62 * near);
}, [[0, '#ffeec8'], [0.12, '#ffcf9e'], [0.27, '#f7a192'], [0.46, '#bf7cb0'], [0.74, '#7361b4'], [1, '#3d4699']], { grain: 0.16, step: 5, seed: 28 }));
let fogSkyOnce;
/** What rises out of the fog far away: the two towers of the bridge, and hills with houses */
const beyond = () => art('store beyond', 1300, 700, (c) => {
  const [steel, sunny, haze] = ['#7c5ba6', '#ffb48a', '#ee9f98'];
  // the bridge: towers with their crossbars, the cable between them
  for (const [x, k] of [[250, 1], [860, 0.62]]) {
    for (const side of [-1, 1]) form(c, [[x + side * 34 * k - 11 * k, 620], [x + side * 30 * k - 8 * k, 640 - 520 * k], [x + side * 30 * k + 8 * k, 640 - 520 * k], [x + side * 34 * k + 11 * k, 620]], steel, sh(x - 60 * k, 0, x + 20 * k, 0, sunny, 0.8), sh(0, 620, 0, 640 - 330 * k, haze, 0.95));
    for (const up of [500, 410, 310, 200]) form(c, (q) => q.rect(x - 32 * k, 640 - up * k, 64 * k, 15 * k), steel, sh(x - 60 * k, 0, x + 20 * k, 0, sunny, 0.7), sh(0, 620, 0, 640 - 330 * k, haze, 0.8));
  }
  const cable = (from, to, sag, count = 24) => Array.from({ length: count + 1 }, (_, i) => {
    const u = i / count;
    return [mix(from[0], to[0], u), mix(from[1], to[1], u) + sag * 4 * u * (1 - u)];
  });
  const [a, b] = [[250, 126], [860, 320]];
  form(c, limb(cable(a, b, 150), Array(8).fill(3.4)), steel);
  form(c, limb(cable([-40, 330], a, 40), Array(8).fill(3.4)), steel);
  form(c, limb(cable(b, [1300, 470], 40), Array(8).fill(2.4)), steel);
  for (const [x, y] of cable(a, b, 150, 30).slice(1, -1)) form(c, (q) => q.rect(x, y, 1.6, 560 - y), rgba(steel, 0.6));
}, 1);
const FRONT = { x: 534, right: 1734 };
/** A house of this street: walls, cornice, a bay window. x0..x1, top = y of its roof edge */
function house(c, x0, x1, top, { wall, lit, shade, trim, dark, seed = 1, fog = 0 }) {
  const wide = x1 - x0;
  form(c, [[x0, streetAt(x0) + 20], [x0, top], [x1, top], [x1, streetAt(x1) + 20]], wall, sh(x1 + 20, 0, x0 + wide * 0.35, 0, shade, 0.75), sh(x0 - 10, 0, x0 + wide * 0.3, 0, lit, 0.85));
  for (let y = top + 40; y < streetAt(x0); y += 23) form(c, (q) => q.rect(x0, y, wide, 2), rgba(shade, 0.35)); // boards
  form(c, (q) => q.rect(x0 - 16, top - 12, wide + 32, 34), trim, sh(0, top + 26, 0, top - 4, shade, 0.8));
  for (let i = 0; i < Math.floor(wide / 34); i++) form(c, (q) => q.rect(x0 + 6 + i * 34, top + 22, 14, 17), trim, sh(0, top + 42, 0, top + 24, shade, 0.7));
  const random = prng(seed);
  for (const share of wide > 300 ? [0.28, 0.72] : [0.5]) for (const y of [top + 78, top + 296, top + 514]) {
    const [m, w, h] = [x0 + wide * share, 66, 132];
    if (y + h > streetAt(m) - 60) continue;
    form(c, (q) => q.roundRect(m - w / 2 - 12, y - 14, w + 24, h + 28, 5), trim, sh(m + w, 0, m - w * 0.3, 0, shade, 0.7));
    form(c, (q) => q.rect(m - w / 2, y, w, h), random() > 0.72 ? '#ffd9a0' : dark, sh(m - w / 2, y, m + w / 2, y + h, '#9d8cd8', 0.5));
    form(c, (q) => { q.rect(m - 2.5, y, 5, h); q.rect(m - w / 2, y + h * 0.46, w, 5); }, trim);
  }
  if (fog > 0) form(c, [[x0 - 20, streetAt(x0) + 30], [x0 - 20, top - 20], [x1 + 20, top - 20], [x1 + 20, streetAt(x1) + 30]], null, sh(0, streetAt(x0), 0, top + 60, '#d58fa6', fog));
}
/** The stripes of the awning: how many, and [base, lit, dark] of the light and of the violet ones */
export const STRIPES = { count: 24, tones: [['#fbeedd', '#fffaf0', '#b79cc4'], ['#6a55b8', '#c9a4d8', '#33246e']] };
/**
 * The striped awning: its upper edge from (x, y) on, `wide` px long. drop = how far its front edge hangs lower, out = how far it stands out at both sides, open 0..1
 */
export function awningOf(c, x, y, wide, { drop = 118, out = 26, count = STRIPES.count, tones = STRIPES.tones, open = 1, glow = 0 } = {}) {
  const low = y + drop * open;
  const at = (i, front) => (front ? x - out + (i / count) * (wide + 2 * out) : x + (i / count) * wide);
  for (let i = 0; i < count; i++) {
    const [base, lit, dark] = tones[i % tones.length];
    form(c, [[at(i, 0), y], [at(i + 1, 0) + 0.6, y], [at(i + 1, 1) + 0.6, low], [at(i, 1), low]], base, sh(0, low + 20, 0, y + drop * 0.35, dark, 0.55), sh(0, y - 6, 0, y + 34, lit, 0.7));
    const [a, b] = [at(i, 1), at(i + 1, 1)];
    form(c, (q) => { q.moveTo(a, low - 1); q.lineTo(b + 0.6, low - 1); q.lineTo(b + 0.6, low + 18); q.quadraticCurveTo((a + b) / 2, low + 46, a, low + 18); q.closePath(); }, base, sh(0, low + 50, 0, low - 6, dark, 0.75), glow > 0 && sh(0, low + 46, 0, low, P.c1, glow));
  }
  form(c, (q) => q.rect(x - 8, y - 12, wide + 16, 16), '#4a3b8c', sh(0, y + 6, 0, y - 10, '#1f1650', 0.8));
}
/** The front of the store with a hole where the window is */
const front = (density) => art(`store front ${density}`, W + 160, H + 160, (c) => {
  c.translate(80, 80);
  const { x, right } = FRONT;
  const { x: px, y: py, wide, high } = PANE;
  const [trim, dusk] = ['#cbb0d8', '#43348a']; // what is painted light, and the shadow on it
  form(c, [[x, streetAt(x) + 24], [x, -80], [right, -80], [right, streetAt(right) + 24]], '#5d4aa4', sh(right + 20, 0, mix(x, right, 0.4), 0, '#2a1d6a', 0.8), sh(x - 20, 0, x + 260, 0, '#ffa48e', 0.75), sh(0, 1100, 0, 640, '#2a1d6a', 0.7));
  for (let y = -70; y < 90; y += 23) form(c, (q) => q.rect(x, y, right - x, 2), rgba('#2a1d6a', 0.45));
  // the lower edge of a bay window on the first floor
  form(c, [[714, -80], [1334, -80], [1334, -10], [1284, 26], [764, 26], [714, -10]], trim, sh(1354, 0, 854, 0, dusk, 0.85), sh(0, 30, 0, -20, dusk, 0.6));
  form(c, (q) => q.rect(774, -80, 500, 62), '#32267c', sh(774, -80, 1154, 0, '#8d7ccc', 0.5));
  form(c, (q) => { for (const at of [932, 1108]) q.rect(at, -80, 8, 64); }, trim);
  // frame of the window and of the door
  form(c, (q) => q.rect(px - 30, py - 30, wide + 60, high + 92), trim, sh(px + wide + 40, 0, px + 200, 0, dusk, 0.8), sh(0, py + high + 66, 0, py + high - 20, dusk, 0.7));
  form(c, (q) => q.rect(px - 12, py - 12, wide + 24, high + 24), '#3a2a74', sh(px + wide, 0, px + 200, 0, '#1a114e', 0.8));
  c.save();
  c.globalCompositeOperation = 'destination-out';
  c.fillRect(px, py, wide, high);
  c.restore();
  for (let i = 0; i < 6; i++) form(c, (q) => q.roundRect(px + 6 + i * 134, py + high + 78, 118, 90, 5), rgba('#2a1d6a', 0.5), sh(px + i * 134 + 120, 0, px + i * 134 + 60, 0, '#8f73c0', 0.5)); // panels under it
  form(c, (q) => q.rect(1460, py - 30, 208, 640), trim, sh(1684, 0, 1514, 0, dusk, 0.85));
  form(c, (q) => q.rect(1484, py - 6, 160, 620), '#43358e', sh(1654, 0, 1524, 0, '#1d1356', 0.8), sh(1474, 0, 1526, 0, '#ff9f8c', 0.4));
  form(c, (q) => q.rect(1504, py + 14, 120, 300), '#1f1658', sh(1504, py, 1624, py + 300, '#6685d4', 0.6), sh(1484, 0, 1574, 0, P.c2, 0.45));
  form(c, circlePts(1628, py + 372, 9, 20), '#f0b75a');
  // the step in front of the door
  form(c, [[1444, 766], [1684, 766], [1684, streetAt(1684) + 30], [1444, streetAt(1444) + 30]], '#9a80c0', sh(1694, 0, 1484, 0, '#3d2f80', 0.85));
}, density);
/** Pavement and street, both climb to the right. The low sun comes from the left, the right end lies in shadow */
const pavement = () => art('store pavement', W + 160, 760, (c) => {
  c.translate(80, -360);
  const strip = (from, to) => [[-80, streetAt(-80) + from], [W + 80, streetAt(W + 80) + from], [W + 80, streetAt(W + 80) + to], [-80, streetAt(-80) + to]];
  form(c, strip(0, 96), '#8a6cb4', sh(W, 0, W * 0.3, 0, '#3d2f80', 0.8), sh(-80, 0, 620, 0, '#ffbd98', 0.85));
  for (let x = -60; x < W + 60; x += 128) form(c, limb([[x, streetAt(x)], [x - 46, streetAt(x - 46) + 96]], [1.6, 2.4]), rgba('#33266f', 0.6));
  form(c, strip(92, 122), '#d3b0cc', sh(0, 1200, 0, 700, '#5f4c9e', 0.6), sh(W, 0, W * 0.4, 0, '#4a3a8c', 0.75));
  form(c, strip(120, 900), '#46357e', sh(W, 0, W * 0.4, 0, '#1b134e', 0.9), sh(-80, 1100, 560, 1000, '#c87a92', 0.75));
  for (const [from, wide] of [[196, 9], [228, 5], [330, 12]]) form(c, strip(from, from + wide), rgba('#150e42', 0.7)); // the rails of the cable car
  for (const from of [193, 326]) form(c, strip(from, from + 3), rgba('#ffc4a4', 0.6));
}, 1);
/** Fog that moves slowly along the street. y = where it lies, dense 0..1 */
function fogBank(ctx, t, y, dense, seed, speed = 14) {
  const random = prng(seed);
  for (let i = 0; i < 7; i++) {
    const x = ((i * 380 + 240 * random() + t * speed) % 2700) - 380;
    halo(ctx, x, y + 60 * (random() - 0.5) + SLOPE * (900 - x) * 0.6, 420 + 120 * random(), i % 2 ? '#e8a2a6' : '#a27cbc', dense * (0.5 + 0.3 * random()), { flat: 0.34, op: 'source-over', grain: 0.4 });
  }
}
/** A street lamp close to the lens, still lit */
const lamp = () => art('store lamp', 300, 1200, (c) => {
  form(c, limb([[150, 1200], [150, 250]], [17, 11]), '#2b1f66', sh(130, 0, 156, 0, '#ffc2a4', 0.75));
  for (const y of [980, 700, 300]) form(c, (q) => q.roundRect(126, y, 48, 20, 8), '#2b1f66', sh(120, 0, 160, 0, '#ffc2a4', 0.6));
  form(c, [[112, 60], [188, 60], [174, 226], [126, 226]], '#ffe7b8', sh(180, 240, 150, 120, '#e59a78', 0.7));
  form(c, (q) => { q.rect(146, 60, 7, 168); q.rect(104, 224, 92, 14); }, '#2b1f66');
  form(c, [[96, 64], [204, 64], [166, 18], [134, 18]], '#2b1f66', sh(100, 60, 150, 50, '#ffc2a4', 0.7));
}, 1);
/** 3.22 and 3.23: first the street, then through the window to her. show.disc false leaves her out · show.lamp 0..1 = how far the street lamp has come out of the haze */
export function bossOfTheStore(ctx, t, s, show = {}) {
  const plan = storePlan(s);
  const near = smooth(plan.near, plan.near + 1.25, t);
  const seen = zoomTo(near);
  const calm = 1 + 0.03 * lin(plan.a, plan.near, t); // it already goes a little closer before
  const z = seen.z * mix(calm, 1, near);
  const cx = mix(PANE.x + LUNA.x * PANE.size, seen.x, near);
  const cy = mix(PANE.y + LUNA.y * PANE.size, seen.y, near);
  const boss = s2(lin(plan.boss - 0.08, plan.boss + 0.2, t));
  const wake = 0.35 + 0.65 * s2(lin(plan.machine - 0.05, plan.machine + 0.4, t));
  ctx.save();
  if (near >= 1) ctx.translate(0, 0);
  else {
    ctx.translate(seen.sx, seen.sy);
    ctx.scale(z, z);
    ctx.translate(-cx, -cy);
  }
  withUnit(near >= 1 ? 1 : z, () => {
    if (near < 1) outside(ctx, t, z, false);
    ctx.save();
    if (near < 1) {
      ctx.beginPath();
      ctx.rect(PANE.x, PANE.y, PANE.wide, PANE.high);
      ctx.clip();
      ctx.translate(PANE.x, PANE.y);
      ctx.scale(PANE.size, PANE.size);
    }
    withUnit(near < 1 ? PANE.size : 1, () => {
      const push = 1 + 0.035 * lin(plan.near + 1.25, plan.end, t);
      ctx.translate(960, 480);
      ctx.scale(push, push);
      ctx.translate(-960, -480);
      storeRoom(ctx, t, { full: smooth(0.15, 0.6, near), boss, wake, disc: show.disc !== false, plan, tags: [t > plan.luna - 0.35 ? 1 : null, t > plan.staff - 0.35 ? 1 : null] });
      // the morning comes in from behind us and lies on wall and counter
      halo(ctx, 1560, 620, 760, '#ffb79a', 0.32, { flat: 0.8, grain: 0.4 });
    });
    ctx.restore();
    if (near < 1) outside(ctx, t, z, true, near, show.lamp);
  });
  ctx.restore();
}
/** The way of the camera from the street into the room: which point of the street picture stands where on the screen, and how big */
function zoomTo(share) {
  const z = Math.exp(mix(0, Math.log(1 / PANE.size), share));
  const [from, to] = [[PANE.x + LUNA.x * PANE.size, PANE.y + LUNA.y * PANE.size], [LUNA.x, LUNA.y]];
  const along = (z - 1) / (1 / PANE.size - 1);
  return { z, x: from[0], y: from[1], sx: mix(from[0], to[0], along), sy: mix(from[1], to[1], along) };
}
/** Everything outside. before = false: what lies behind the glass, true: the front of the house and what stands before it. near 0..1 = how far we have come to the glass: then we look through it and under the awning. there 0..1 = how much there is of the street lamp */
function outside(ctx, t, z, before, near = 0, there = 1) {
  if (!before) {
    ctx.drawImage(fogSkyOnce ??= skyFog(), -80, -80);
    halo(ctx, 190, 470, 400, '#ffe3b0', 0.75, { grain: 0.3 });
    ctx.drawImage(beyond(), -40, 60);
    fogBank(ctx, t, 610, 0.62, 5, 9);
    const left = art('store houses left', 760, H + 160, (c) => {
      c.translate(120, 80);
      house(c, -110, 96, 782, { wall: '#a078b6', lit: '#ffc4a2', shade: '#6d55a2', trim: '#dcb4cc', dark: '#5f4a98', seed: 3, fog: 0.9 });
      house(c, 84, 306, 690, { wall: '#7f63ae', lit: '#ffb796', shade: '#4d3b8e', trim: '#ccaad0', dark: '#46368a', seed: 4, fog: 0.75 });
      house(c, 296, 540, 566, { wall: '#614c9e', lit: '#ffa58c', shade: '#34276f', trim: '#b99bca', dark: '#32267c', seed: 9, fog: 0.5 });
    }, 1);
    ctx.drawImage(left, -120, -80);
    return;
  }
  const sharp = smooth(1.05, 1.5, z);
  ctx.drawImage(front(1), -80, -80);
  if (sharp > 0) {
    ctx.save();
    ctx.globalAlpha *= sharp;
    ctx.drawImage(front(2), -80, -80, W + 160, H + 160);
    ctx.restore();
  }
  // the light of the disc on the frame, and the glass
  clipped(ctx, (c) => c.rect(PANE.x, PANE.y, PANE.wide, PANE.high), (c) => {
    const shine = 0.12 * (1 - smooth(0.35, 0.92, near));
    form(c, [[PANE.x + 520, PANE.y], [PANE.x + 640, PANE.y], [PANE.x + 430, PANE.y + PANE.high], [PANE.x + 310, PANE.y + PANE.high]], rgba('#ffe6d8', shine));
    form(c, [[PANE.x + 670, PANE.y], [PANE.x + 700, PANE.y], [PANE.x + 490, PANE.y + PANE.high], [PANE.x + 460, PANE.y + PANE.high]], rgba('#ffe6d8', shine));
  });
  if (z < 1.9) {
    const right = art('store house right', 400, H + 160, (c) => {
      c.translate(-1710, 80);
      house(c, 1734, 2120, -160, { wall: '#483a8c', lit: '#c4808e', shade: '#1f1558', trim: '#9f86c0', dark: '#1f165c', seed: 6 });
    }, 1);
    ctx.drawImage(right, 1710, -80);
  }
  const roof = art('store awning', 1240, 240, (c) => awningOf(c, 60, 40, 1120, { drop: 104 }), 1);
  const under = 90 * smooth(0.1, 0.96, near); // it stands nearer to us than the glass and leaves the picture first
  form(ctx, [[584, 262 - under], [1704, 262 - under], [1664, 330 - under], [594, 330 - under]], rgba('#1f1650', 0.5)); // its shadow
  ctx.drawImage(roof, 534, 108 - under);
  ctx.drawImage(pavement(), -80, 360);
  halo(ctx, 984, 940, 460, P.c1, 0.4, { flat: 0.3, grain: 0.5 });
  fogBank(ctx, t, 1010, 0.62, 9, 26);
  if (z < 1.6) {
    halo(ctx, 118, 96, 210, '#ffdf9e', 0.8 * there);
    ctx.save();
    ctx.globalAlpha *= there;
    ctx.drawImage(lamp(), -36, -40);
    ctx.restore();
  }
}

// ── 3.21 → 3.22 · the lost wheel rolls into the fog and is the disc behind the counter ──
export const wheelIsTheBoss = {
  k: 'fn', lead: 0.2, dur: 1.3,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = timesOf(s, '3.22', '3.23');
    const plan = landingPlan(s);
    // a bank of fog comes from the right: before it the old street, behind it the next one
    const x = mix(W + 900, -1100, lin(0, 1, u));
    const come = 1 - (1 - lin(0.1, 1, u)) ** 3;
    const side = (from, to, dx, picture) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(from, -60, to - from, H + 120);
      ctx.clip();
      ctx.translate(dx, 0);
      picture();
      ctx.restore();
    };
    if (x > 0) side(-60, x, -900 * smooth(0, 1, u) ** 1.4, () => firstOnes(ctx, t, s, { wheel: { there: false, shade: 1 - lin(0, 0.2, u) } }));
    if (x < W) side(Math.max(-60, x), W + 60, 760 * (1 - come), () => bossOfTheStore(ctx, t, next, { disc: u >= 0.86, lamp: smooth(0.74, 1, u) })); // the lamp stands nearest to us and comes out of the haze last
    fogWall(ctx, x, t);
    // the wheel stays before our eyes
    const [fx, fy, turn] = wheelOnScreen(t, plan, trackAt(t, plan));
    const to = [PANE.x + LUNA.x * PANE.size, PANE.y + (LUNA.y + 7 * Math.sin(t * 1.3)) * PANE.size];
    const way = smooth(0.06, 0.86, u);
    const place = [mix(fx, to[0], way), mix(fy, to[1], way) - 150 * Math.sin(Math.PI * way) ** 1.2 * (1 - 0.4 * way)];
    const r = Math.exp(mix(Math.log(35 * trackAt(t, plan).near), Math.log(LUNA.r * PANE.size), way));
    if (u < 0.86) {
      halo(ctx, place[0], place[1], r * 2.4, P.c1, 0.75 * way);
      const tyre = 1 - smooth(0.4, 0.8, u);
      if (tyre > 0.02) wheel(ctx, place[0], place[1], r, { turn: turn + (place[0] - fx) / 60, hub: mix(0.86, 0.56, tyre), lit: mix(1, 0.8, tyre) });
      else turbine(ctx, place[0], place[1], r, { turn: spin(t, -20, 1.1), blur: 0.35, lit: 0.75, glow: 0.7 });
    }
    return undefined;
  },
};
const FOG = {
  wide: 1900, high: 1400, top: -150,
  depths: [ // far … near: how far it reaches, how far apart its rows are, how much faster than the middle it passes, its three tones
    { reach: 1, row: 168, pace: -80, tone: '#8368b8', lit: '#c98fb6', foot: '#5f4a9c' },
    { reach: 0.74, row: 196, pace: 20, tone: '#9a79c2', lit: '#eaaab2', foot: '#7459ab' },
    { reach: 0.46, row: 236, pace: 140, tone: '#b08cca', lit: '#f6c0b2', foot: '#8768b8' },
  ],
};
/** One depth of the fog bank, its middle at wide / 2: big round puffs inside, small ones at the rim, the morning on every crown. Low over the street it runs ahead, high up it stays behind */
const fogDepth = (k) => art(`store fog depth ${k}`, FOG.wide, FOG.high, (c) => {
  const random = prng(61 + 7 * k);
  const { reach, row, tone, lit, foot } = FOG.depths[k];
  const puffs = [];
  for (let y = 30; y < FOG.high + 60; y += row) {
    const low = clamp(y / FOG.high);
    const [ahead, behind] = [reach * mix(420, 700, low ** 1.5), reach * mix(660, 460, low)];
    for (let x = -ahead, r = 0; x < behind; x += r * (0.95 + 0.35 * random())) {
      const inside = clamp(Math.min(x + ahead, behind - x) / 320);
      r = mix(80, 214, inside) * (0.76 + 0.48 * random());
      puffs.push([FOG.wide / 2 + x, y + 120 * (random() - 0.5), r]);
    }
  }
  if (k === 0) { // behind everything: here one street is cut off and the next one begins
    c.fillStyle = tone;
    c.fillRect(FOG.wide / 2 - 170, 0, 340, FOG.high);
  }
  puffs.sort((a, b) => a[1] + 0.4 * a[2] - b[1] - 0.4 * b[2]);
  for (const [x, y, r] of puffs) form(c, (q) => q.arc(x, y, r, 0, 7), tone, sh(x - 0.35 * r, y - r, x + 0.1 * r, y + 0.15 * r, lit, 0.85), sh(x + 0.2 * r, y + r, x, y, foot, 0.7));
}, 0.6);
/** A bank of fog as high as the picture, x = its middle, where one street ends and the next one begins. Its near puffs pass faster than its far ones, so it rolls in */
function fogWall(ctx, x, t) {
  const far = (x - W / 2) / W;
  FOG.depths.forEach(({ reach, pace }, k) => {
    const middle = x + pace * far;
    if (Math.abs(middle - W / 2) < W / 2 + 830 * reach) ctx.drawImage(fogDepth(k), middle - FOG.wide / 2, FOG.top + 12 * Math.sin(2.2 * t + 2 * k), FOG.wide, FOG.high);
  });
}
