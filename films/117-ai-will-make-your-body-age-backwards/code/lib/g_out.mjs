// S.46 to S.48: the street with the full bags, the fist around the handles, and the stall where the money of the capsules turns into food.
import { circlePts, dress, form, halo, lin, LOOK, mix, P, personF, scaled, type } from '../../../../bausatz/index.mjs';
import { aim, hand, POSE } from '../../../../bausatz/hands.mjs';
import { apple, blot, chance, cloud, crownTree, faded, lay, lineOf, on, scenery, smooth, softly, TAU } from './g_kit.mjs';
import { body, fade, rim, you } from './signs.mjs';

// ── the bags ──
export const BAGS = [{ cloth: ['#3f8f8a', '#d8f8dc', '#1f4a68'], band: '#f3dfb8' }, { cloth: ['#d0703a', '#ffe0a0', '#7a2f4c'], band: '#fff0cc' }];
/** Leek: long pale stems with leaves, (x, y) = where they come out of the bag */
function leek(c, x, y, long, lean, sway = 0) {
  for (const [dx, extra, turn] of [[-20, 0.92, -0.1], [16, 1, 0.08], [0, 0.84, 0]]) {
    c.save();
    c.translate(x + dx, y);
    c.rotate(lean + turn + sway);
    const l = long * extra;
    body(c, [[-13, 30], [-14, -l * 0.5], [14, -l * 0.5], [13, 30]], '#e8ecc0', fade(16, 0, -10, 0, '#fffbe0', 0.8), fade(0, -l * 0.5, 0, -l * 0.18, '#7fb07a', 0.8));
    for (const [a, r] of [[-0.42, 0.62], [0.4, 0.6], [-0.14, 0.74], [0.16, 0.7]]) {
      const [tx, ty] = [Math.sin(a) * l * r, -l * 0.46 - Math.cos(a) * l * r * 0.8];
      body(c, smooth([[-12, -l * 0.44], [tx * 0.5 - 15, (ty - l * 0.46) / 2], [tx, ty], [tx * 0.5 + 15, (ty - l * 0.46) / 2 + 8], [12, -l * 0.44]]), '#4f8f72', fade(tx + 20, ty, 0, -l * 0.4, '#e0f0a8', 0.75));
    }
    c.restore();
  }
}
/** A full bag that hangs from its handles, (x, y) = where the hand holds them, w = width of its belly. kind 0 | 1, swing = radians, strap = length of the handles in w */
export function bag(c, x, y, w, kind, { swing = 0, strap = 0.5, side = 1, straps = true } = {}) {
  const { cloth: [base, lit, dark], band } = BAGS[kind];
  scaled(c, x, y, w / 200, (q) => {
    const top = strap * 200;
    if (kind === 0) leek(q, -30, top + 30, 190, -0.26, swing * 0.6);
    else {
      body(q, smooth([[-66, top + 40], [-92, top - 60], [-62, top - 96], [-30, top - 70], [-16, top + 40]]), '#d99a5a', fade(-20, top - 100, -80, top + 10, '#fff0c0', 0.8));
      for (const v of [-58, -28, 2]) lineOf(q, [[-78, top + v], [-40, top + v - 12]], [[7, '#a8643c', 0.8]]);
      apple(q, 40, top - 4, 32);
      apple(q, 84, top + 12, 26, { tones: ['#c9b13a', '#fff3a8', '#6a6a3c'] });
    }
    const belly = smooth([[-84, top + 14, 1], [-40, top + 6], [0, top + 10], [40, top + 6], [84, top + 14, 1], [108, top + 110], [98, top + 214], [60, top + 236], [0, top + 240], [-60, top + 236], [-98, top + 214], [-108, top + 110]]);
    body(q, belly, base, (p) => { lineOf(p, [[-120, top + 140], [0, top + 156], [120, top + 140]], [[34, band, 0.92], [4, dark, 0.25]], { curved: true }); }, fade(110 * side, top + 40, -20 * side, top + 120, lit, 0.7), fade(-112 * side, top + 230, 20 * side, top + 90, dark, 0.85), rim(belly, dark, 14, 0.4));
    for (const [dx, a] of [[-52, 0.9], [-6, 0.7], [44, 0.8]]) lineOf(q, [[dx, top + 26], [dx * 1.16 + 5, top + 74], [dx * 1.1, top + 108]], [[5, dark, 0.35 * a]], { curved: true });
    if (straps) for (const [dx, colour] of [[10, dark], [0, base]]) lineOf(q, [[-58, top + 34], [-44 + dx * 0.4, top * 0.45], [-9 + dx * 0.3, 2 + dx * 0.3], [9 + dx * 0.3, 2 + dx * 0.3], [44 + dx * 0.4, top * 0.45], [58, top + 34]], [[13, colour], [4, lit, dx ? 0 : 0.6]], { curved: true });
  }, swing);
}

// ── S.46 ──
export const WALK = { x: 960, y: 1246, h: 1190 }; // you in the street, when the picture stands
/** Hand of yours in the street: 0 = left in the picture, 1 = right. h = your height at that moment */
export const handOf = (i, y, h) => [WALK.x + (i ? 1 : -1) * 0.142 * h, y - 0.412 * h];
/** A street in the afternoon, from the height of your knees. ph = walk, h, y = your size and place */
export function street(ctx, t, { ph, h, y, bare = false }) {
  scenery(ctx, 'street', (c) => {
    lay(c, 1010, 470, 720, [[0, '#7a78c0'], [0.35, '#c09ac8'], [0.62, '#f3ae94'], [0.85, '#ffdf9c'], [1, '#fffbe0']], { base: 0.16, seed: 221 });
    form(c, circlePts(1010, 470, 92, 80), '#fff8d8', fade(1010, 570, 1010, 400, '#ffd880', 0.6));
    // houses that run towards the sun
    const row = [[-150, 0.02, '#8a5fa0', 1.15], [150, 0.3, '#a8709c', 1.0], [420, 0.52, '#9a78b8', 1.12], [620, 0.68, '#c08aa0', 0.95], [760, 0.8, '#b08ab8', 1.05]];
    const far = [900, 640];
    const put = (x, up, side) => [far[0] + side * (far[0] - x) * (side < 0 ? 1 : 1.12) + (side < 0 ? 0 : 0), far[1] - up];
    for (const side of [-1, 1]) for (const [i, [x, , base, tall]] of row.entries()) {
      const next = row[i + 1]?.[0] ?? 840;
      const size = (px) => (far[0] - px) / 1050;
      const [a, b] = [size(x), size(next)];
      const wall = [[...put(x, 830 * tall * a, side)], [...put(next, 830 * tall * b, side)], [...put(next, -330 * b, side)], [...put(x, -330 * a, side)]];
      const [x0, x1] = [wall[0][0], wall[1][0]];
      body(c, wall, side < 0 ? base : ['#c98a8c', '#8a78b8', '#d09a8a', '#a87fb0', '#c08aa0'][i], fade(x1, 400, mix(x1, x0, 0.9), 500, '#ffd8a0', side < 0 ? 0.55 : 0.4), fade(x0, 900, mix(x0, x1, 0.7), 500, '#4a3a8c', 0.6));
      for (const v of [0.24, 0.5, 0.76]) for (const u of [0.22, 0.55, 0.85]) {
        const k = mix(a, b, u);
        const px = mix(x0, x1, u);
        const top = far[1] - 830 * tall * k * (1 - v * 0.86) ;
        const w = Math.abs(x1 - x0) * 0.13;
        form(c, [[px - w / 2, top], [px + w / 2, top], [px + w / 2, top + 130 * k], [px - w / 2, top + 130 * k]], v === 0.5 && (i + u * 3) % 2 < 1 ? '#ffe0a0' : '#5a4a9a', fade(px + w, top, px - w, top + 120 * k, '#ffe8c0', 0.45));
      }
      if (i < 3) { // awning of a shop
        const at = (u, up) => put(mix(x, next, u), up * mix(a, b, u), side);
        const out = side < 0 ? 1 : -1;
        for (let s = 0; s < 6; s++) form(c, [at(0.12 + s * 0.13, 120), at(0.25 + s * 0.13, 120), [at(0.25 + s * 0.13, 10)[0] + out * 90 * b, at(0.25 + s * 0.13, 10)[1]], [at(0.12 + s * 0.13, 10)[0] + out * 90 * b, at(0.12 + s * 0.13, 10)[1]]], s % 2 ? '#fff0d0' : ['#d0703a', '#3f8f8a', '#8a5aa8'][i]);
      }
    }
    // ground
    form(c, [[840, 640], [1010, 640], [2300, 1230], [-380, 1230]], '#c08aa4', fade(960, 640, 960, 1160, '#fff0c0', 0.85), fade(-200, 1200, 700, 900, '#6a4f9c', 0.5));
    for (const x of [-900, -420, 0, 420, 900, 1500]) lineOf(c, [[930 + x * 0.05, 642], [960 + x * 1.5, 1230]], [[4, '#8a5f9c', 0.6]]);
    for (const v of [690, 740, 810, 900, 1030]) lineOf(c, [[-140, v], [2060, v]], [[3 + (v - 640) / 90, '#8a5f9c', 0.4]]);
    crownTree(c, 610, 720, 250, { side: 1, tones: ['#6a9a7c', '#fff0a8', '#4a4a84'] });
    crownTree(c, 1330, 760, 300, { side: -1, tones: ['#6a9a7c', '#fff0a8', '#4a4a84'] });
  }, [1010, 470, 1000, 0.05, 0.62]);
  cloud(ctx, 760 + 5 * (t % 90), 200, 260, { base: '#f0c0b8' });
  halo(ctx, 1010, 470, 520, '#fff0b8', 0.5, { grain: 0.35 });
  // two people further down the street
  for (const [px, py, ph0, look] of [[806, 742, 0, dress('slate', 'deep')], [1150, 716, 0.4, dress('plum', 'light', { hair: '#5a3a5c' })]]) personF(ctx, px + 5 * t % 40, py, 150, { t, look, back: 1, ph: t * 0.8 + ph0, amp: 0.8, l: px < 960 ? 0.2 : 1, r: px < 960 ? 1 : 0.2 });
  // your shadow falls towards us
  faded(ctx, 0.5, (c) => form(c, [[WALK.x - 130, y - 30], [WALK.x + 130, y - 30], [WALK.x + 420, 1300], [WALK.x - 420, 1300]], '#5a3f8c'));
  const swing = Math.sin(TAU * ph);
  you(ctx, WALK.x, y, h, { t, yaw: 0, age: 60, stoop: 0.05, ph, amp: 0.8, nod: 0.05, arms: { l: [22 + 26 * swing, 128, 440], r: [22 - 26 * swing, -128, 440] }, l: 0.85, r: 1, top: 1, shade: 0.8 });
  for (const i of bare ? [1] : [0, 1]) {
    const [bx, by] = handOf(i, y, h);
    bag(ctx, bx + (i ? 14 : -14), by, 0.225 * h, i, { swing: 0.05 * Math.sin(TAU * ph + i * 2.4), side: i ? -1 : 1, strap: 0.46 });
  }
}

// ── S.47 ──
export const FIST = { x: 900, y: 440, size: 620 }; // the bar in the fist and the size of the hand
const HOLD = { pose: POSE.hook, yaw: 158, pitch: 8, roll: 176, look: LOOK.yellow, l: 0.35, r: 1, top: 0.3, shade: 0.7, sleeve: 60 };
/** The fist around the handles of the bag. shake = px it trembles, pull 0..1 = how much weight hangs on it */
export function fistShot(ctx, t, { shake, weight }) {
  scenery(ctx, 'fist', (c) => {
    lay(c, 1500, 330, 1050, [[0, '#6a5aa8'], [0.35, '#b684b8'], [0.62, '#f3a98c'], [0.85, '#ffd796'], [1, '#fffbe0']], { base: 0.18, seed: 222 });
    // the street out of focus: soft discs of light
    const spots = chance(47, 60);
    for (let i = 0; i < 20; i++) halo(c, 80 + spots[i * 3] * 1800, 160 + spots[i * 3 + 1] * 640, 60 + 90 * spots[i * 3 + 2], ['#ffe8b0', '#ffb890', '#d8a8e0'][i % 3], 0.55, { grain: 0.35 });
    body(c, smooth([[-140, 760, 1], [300, 720], [900, 770], [1500, 720], [2060, 760, 1], [2060, 1210, 1], [-140, 1210, 1]]), '#a8709c', fade(1500, 720, 900, 1150, '#ffd8a0', 0.7));
  }, [1500, 330, 1400, 0.28, 0.76]);
  const { x, y, size } = FIST;
  const dx = shake * Math.sin(t * 41) + 0.6 * shake * Math.sin(t * 67 + 1);
  const dy = shake * 0.6 * Math.sin(t * 53 + 2) + 10 * weight;
  const at = [x + dx, y + dy];
  const wide = 760;
  // bag below: its handles run up into the fist, one before and one behind it
  const strap = (c, sag, colours) => {
    const line = [[at[0] - wide * 0.31, 1010], [at[0] - 190 + sag, 700], [at[0] - 106, at[1] + 62], [at[0] - 70, at[1] - 2], [at[0] + 70, at[1] - 2], [at[0] + 106, at[1] + 62], [at[0] + 190 - sag, 700], [at[0] + wide * 0.31, 1010]];
    lineOf(c, line, [[74, colours[2]], [62, colours[0]]], { curved: true });
    lineOf(c, line.map(([px, py]) => [px + 16, py - 6]), [[13, colours[1], 0.75]], { curved: true });
    lineOf(c, line, [[3, colours[2], 0.6]], { curved: true });
  };
  const tones = BAGS[0].cloth;
  strap(ctx, -34, [tones[2], tones[0], '#14304c']);
  bag(ctx, at[0] + dx * 0.4, 640, wide, 0, { strap: 0.42, straps: false, swing: 0.012 * Math.sin(t * 2.1) });
  const options = { ...HOLD, t };
  const place = aim(at, 'grip', size, options);
  const elbow = [at[0] - 60, at[1] - 1500];
  hand(ctx, ...place, size, { ...options, elbow, only: 'behind' });
  strap(ctx, 10, tones);
  hand(ctx, ...place, size, { ...options, elbow, only: 'before' });
}

// ── S.48 ──
export const STALL = { back: 560, front: 908, paper: [956, 838, 640] }; // edges of the counter, the wrapping paper in front: middle and width
const CRATES = [[96, 392], [470, 392], [844, 392]]; // left edge and width of each crate at its front
export const YOURBAG = [84, 748, 226]; // your bag in front of the stall: where its handles meet, width
const SELLER = dress(['#4f8a74', '#dcf6c8', '#23506a'], 'brown', { hair: '#1c1440' });
const MEDICINE = [1500, 908]; // the box with the prescribed pills: middle of its lower edge
/** Beans in their pod */
function bean(c, x, y, r, rot) {
  scaled(c, x, y, r / 30, (q) => {
    const pod = smooth([[-46, 6], [-24, -10], [0, -14], [26, -10], [48, 8], [24, 12], [0, 8], [-22, 14]]);
    body(q, pod, '#5f9c5c', fade(30, -16, -20, 10, '#eaf7a8', 0.75));
    for (const dx of [-20, 0, 20]) form(q, circlePts(dx, -2 + Math.abs(dx) * 0.12, 6.5, 18), '#8cc078', fade(dx + 6, -8, dx - 4, 2, '#f6ffc8', 0.7));
  }, rot);
}
/** A round loaf */
function loaf(c, x, y, r, rot = 0) {
  scaled(c, x, y, r / 40, (q) => {
    const crust = smooth([[-52, 14], [-44, -18], [0, -34], [44, -18], [52, 14], [30, 26], [-30, 26]]);
    body(q, crust, '#c47f42', fade(50, -34, -20, 10, '#fff0b8', 0.8), fade(-40, 30, 0, -4, '#7a3f34', 0.6));
    for (const dx of [-22, 2, 26]) lineOf(q, [[dx - 7, -24 + Math.abs(dx) * 0.2], [dx + 7, 2]], [[8, '#fbe0a8', 0.85]]);
  }, rot);
}
const FOODS = [(c, x, y, r, rot) => apple(c, x, y, r, { rot }), bean, loaf];
/** Where the food lies: [x, y, size, turn] for every coin, crate by crate, the ones at the back first */
const PLACES = CRATES.flatMap(([x, w], k) => [[5, 0], [5, 1], [4, 2]].flatMap(([n, row]) => Array.from({ length: n }, (_, i) => [x + 52 + ((i + [0.1, 0.4, 0.3][row]) * (w - 70)) / n, 690 + row * 72 + 8 * Math.sin(i * 2.7 + k), [54, 46, 50][k], 0.5 * Math.sin(i * 3.1 + row + k), k])));
const MOUTH = [548, 262]; // the mouth of the bottle once it has tipped
function coin(c, x, y, r, spin) {
  const w = Math.max(0.16, Math.abs(Math.cos(spin)));
  form(c, (q) => q.ellipse(x, y, r * w, r, 0, 0, TAU), '#d99a3a', fade(x + r, y - r, x - r * 0.4, y + r * 0.4, P.g0, 0.85));
  if (w > 0.4) form(c, (q) => q.ellipse(x, y, r * w * 0.66, r * 0.66, 0, 0, TAU), '#c07f30', fade(x - r, y + r, x + r * 0.2, y, '#ffe6a0', 0.6));
}
/** The capsule bottle, (x, y) = middle of its body, turned by rot */
function capsuleBottle(c, x, y, h, rot, level) {
  scaled(c, x, y, h / 200, (q) => {
    const glass = (p) => p.roundRect(-52, -70, 104, 170, 18);
    body(q, glass, '#7f62b0', fade(56, -60, -20, 40, '#f0d8ff', 0.75), fade(-56, 90, 10, 0, '#3a2a7c', 0.8));
    q.save();
    q.beginPath();
    glass(q);
    q.clip();
    for (let i = 0; i < 16; i++) coin(q, -40 + ((i * 37) % 84), 92 - Math.floor(i / 4) * 26 * level - 6, 17, 0.5 + i);
    q.restore();
    form(q, (p) => p.roundRect(-34, -92, 68, 26, 6), '#9a7cc4', fade(36, 0, -10, 0, '#f6e4ff', 0.8));
    form(q, (p) => p.roundRect(-52, -26, 104, 62, 2), '#fff1d8', fade(-52, 0, 10, 0, '#c9a6c8', 0.6));
    form(q, (p) => p.roundRect(-22, -6, 44, 22, 11), '#d0703a', fade(22, -8, -10, 14, '#ffe0a0', 0.7));
    form(q, (p) => p.rect(-1, -6, 24, 22), '#fbe6c0');
  }, rot);
}
/** When coin i leaves the bottle and how long it flies, in shares of the pour */
const flight = (i) => [((i * 7) % PLACES.length) / PLACES.length * 0.72, 0.28];
/**
 * The stall of the market. pour 0..1 = the bottle tips and its coins fly into the crates and turn into food, square 0..1 = your careful hand has straightened the box, near 0..1 = it has come,
 * glow 0..1 = light on the box
 */
export function stall(ctx, t, { pour, tip, square, near, glow }) {
  const { back, front } = STALL;
  scenery(ctx, 'stall back', (c) => {
    lay(c, 1300, 300, 1000, [[0, '#6a62b4'], [0.35, '#a884c0'], [0.62, '#f0ae98'], [0.85, '#ffdca0'], [1, '#fff8dc']], { base: 0.2, seed: 231 });
    for (const [x, h, base] of [[-60, 360, '#9a7cbc'], [260, 420, '#b88aa8'], [600, 340, '#a884c0'], [1240, 330, '#c89aa4'], [1560, 430, '#a87fb0'], [1840, 360, '#9a7cbc']]) {
      form(c, [[x, back - h], [x + 300, back - h], [x + 300, back + 60], [x, back + 60]], base, fade(x < 1300 ? x + 300 : x, 0, x < 1300 ? x + 60 : x + 260, 0, '#ffdca0', 0.55));
      for (let i = 0; i < 6; i++) form(c, (q) => q.rect(x + 40 + (i % 3) * 82, back - h + 40 + Math.floor(i / 3) * 96, 40, 60), '#6a5aa8', fade(0, back - h + 30, 0, back - h + 160, '#ffe8c0', 0.4));
    }
  }, [1250, 330, 1150, 0.3, 0.76]);
  for (const [px, look, hair, turn, ph] of [[300, dress('slate', 'light', { hair: '#8a4a34' }), 'curl', 0.7, 0], [1330, dress('plum', 'brown', { hair: '#5a3a5c' }), 'short', -0.6, 0.3]]) personF(ctx, (px < 900 ? px + 330 : px + 60) + 24 * Math.sin(t * 0.3 + ph * 9), 760, 420, { t: t + ph * 7, look, hair, turn, l: 0.3, r: 1, nod: 0.06 * Math.sin(t * 1.3) });
  personF(ctx, 1000, 980, 700, { t, look: SELLER, hair: 'bun', turn: mix(-0.55, 0.65, softly(0, 1, near)), nod: -0.16 + 0.05 * Math.sin(t * 2.4), arms: 'down', l: 0.25, r: 1, shade: 0.6 });
  // counter, crates and the roof of the stall
  scenery(ctx, 'stall front', (c) => {
    form(c, [[-140, 640], [2060, 640], [2060, front], [-140, front]], '#b0705c', fade(1300, 640, 900, front, '#ffe0a8', 0.8));
    form(c, [[-140, front], [2060, front], [2060, 1210], [-140, 1210]], '#7a4a7c', fade(1200, front, 1000, 1100, '#e0906c', 0.7), fade(-100, 1100, 400, 850, '#3a2a70', 0.7));
    for (let i = 0; i < 15; i++) lineOf(c, [[-120 + i * 150, front + 24], [-120 + i * 150, 1210]], [[4, '#5a3468', 0.6]]);
    lineOf(c, [[-140, front + 6], [2060, front + 6]], [[16, '#d08a64'], [5, '#fff0c0', 0.9]]);
    for (const [x, w] of CRATES) {
      form(c, [[x + 24, 660], [x + w - 24, 660], [x + w, 900], [x, 900]], '#5a3058');
      form(c, [[x + 18, 640], [x + w - 18, 640], [x + w - 22, 664], [x + 22, 664]], '#c98a5c', fade(0, 640, 0, 664, '#ffe4a8', 0.8));
    }
  }, [1000, 860, 1200, 0.2, 0.55]);
  const flying = [];
  PLACES.forEach(([x, y, r, rot, kind], i) => {
    const [start, long] = flight(i);
    const u = lin(start, start + long, pour);
    if (u <= 0) return;
    if (u < 0.86) { flying.push([x, y, r, i, u / 0.86]); return; }
    const pop = lin(0.86, 1, u);
    FOODS[kind](ctx, x, y, r * (0.45 + 0.55 * pop + 0.24 * Math.sin(Math.PI * pop)), rot);
  });
  scenery(ctx, 'crate fronts', (c) => { for (const [x, w] of CRATES) for (const [y, h] of [[846, 38], [886, 40]]) form(c, (q) => q.roundRect(x - 6, y, w + 12, h - 5, 4), '#b8743f', fade(x + w, y, x + w * 0.2, y + h, '#ffe4a8', 0.8)); });
  // the bottle on its shelf
  form(ctx, [[150, 392], [560, 392], [560, 416], [150, 416]], '#8a5a6c', fade(560, 390, 300, 416, '#ffe4a8', 0.85));
  for (const px of [180, 530]) lineOf(ctx, [[px, -10], [px, 394]], [[6, '#5a3a62']]);
  const rot = 1.72 * tip;
  capsuleBottle(ctx, mix(320, 366, tip), mix(256, 296, tip), 270, rot, 1 - 0.75 * pour);
  for (const [x, y, r, i, u] of flying) {
    const px = mix(MOUTH[0], x, u ** 0.85);
    const py = mix(MOUTH[1], y, u ** 2) - 90 * Math.sin(Math.PI * u) * (0.5 + 0.5 * Math.sin(i * 5));
    coin(ctx, px, py, 34, i + u * 11);
  }
  medicine(ctx, t, square, near, glow);
  blot(ctx, YOURBAG[0], 1118, 190, 22, '#2a1c58', 0.6);
  bag(ctx, ...YOURBAG, 0, { strap: 0.5, side: 1, swing: 0.01 * Math.sin(t * 1.1) }); // your bag, set down in front of the stall
  roof(ctx, t);
}
/** The striped roof over the stall, it moves a little in the wind */
function roof(ctx, t) {
  const w = 160;
  for (let i = -1; i < 13; i++) {
    const [x, low] = [i * w - 20, 118 + 5 * Math.sin(t * 1.8 + i * 0.7)];
    form(ctx, (c) => { c.moveTo(x, -130); c.lineTo(x + w + 1, -130); c.lineTo(x + w + 1, low); c.quadraticCurveTo(x + w / 2, low + 74, x, low); c.closePath(); }, i % 2 ? '#fff0d4' : '#d0703a', fade(x, 0, x, low + 40, i % 2 ? '#c9a0b8' : '#8a3a54', 0.55), fade(x, low + 46, x, low - 10, '#ffe8b0', 0.6));
  }
  form(ctx, [[-140, -10], [2060, -10], [2060, 12], [-140, 12]], '#7a4a7c', fade(0, 12, 0, -10, '#ffd8a0', 0.5));
}
/** The box of the prescribed pills and the hand that sets it straight */
function medicine(ctx, t, square, near, glow) {
  const [x, y] = MEDICINE;
  halo(ctx, x, y - 120, 300, '#fff4d0', 0.6 * glow, { grain: 0.35 });
  blot(ctx, x - 40, y - 2, 260, 26, '#5a2f5c', 0.6);
  ctx.save();
  ctx.translate(x + 180, y);
  ctx.rotate(0.14 * (1 - square));
  ctx.scale(1.16, 1.16);
  ctx.translate(-180, 0);
  form(ctx, [[-180, -230], [-160, -262], [204, -262], [180, -230]], '#e6d4dc', fade(200, -262, -60, -240, '#fffaf0', 0.8));
  form(ctx, [[180, -230], [204, -262], [204, -30], [180, 0]], '#b894c0');
  body(ctx, [[-180, -230], [180, -230], [180, 0], [-180, 0]], '#fff4e0', fade(-180, 0, 40, -160, '#cfa8c4', 0.55));
  form(ctx, [[-180, -204], [180, -204], [180, -176], [-180, -176]], '#4a72c8', fade(180, 0, -60, 0, '#cfe0ff', 0.6));
  type(ctx, 'PRESCRIBED', 0, -92, { size: 45, font: 'sans', weight: 800, sp: 2.4, align: 'center', color: '#2a2468' });
  form(ctx, (c) => c.roundRect(-150, -56, 190, 10, 5), '#b9a4cc');
  form(ctx, (c) => c.roundRect(-150, -36, 120, 10, 5), '#b9a4cc');
  ctx.restore();
  if (near <= 0) return;
  const size = 430;
  const options = { pose: POSE.flat, side: 'right', yaw: 118, pitch: 0, roll: -76, look: LOOK.yellow, l: 0.7, r: 0.3, top: 0.8, t, sleeve: 50 };
  const tip = [x + 206 + 40 * (1 - square) + 620 * (1 - near), y - 178 + 120 * (1 - near)];
  hand(ctx, ...aim(tip, 'middle', size, options), size, { ...options, elbow: [tip[0] + 1100, tip[1] + 420] });
}
