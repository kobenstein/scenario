// 1.13 to 1.15, the stranger's flat and the practice before it: he unpacks the groceries in the light of the fridge, puts the laundry away, and next to a board full of cup rings lies a table without a single one.
import { art, clamp, even, form, H, halo, limb, lin, mix, orb, rgba, s2, scaled, sh, spline, trace, type, W } from '../../../../bausatz/index.mjs';
import { capsule, cupRing, cupTop, GOLD, handT, matter, oval, part, plank, robotS, SHELL } from './signs.mjs';
import { food } from './hook-food.mjs';
import { put } from './matter.mjs';
import { blend } from './hands.mjs';
import { flight, ghost } from './s4.mjs';
import { DUSK, everything, ground, lay, spots } from './s1.mjs';

// ── 1.13: somebody else's flat, two rooms with a wall between them ──
const NEXT_ROOM = 2360; // px from one room to the next
const WALL = [1930, 430]; // where the wall between them begins and how thick it is
const FRIDGE = { x: 1090, y: 64, w: 560, h: 872 };
const GLOW = [1290, 420];
const GREY = matter('#5a5490', '#fff0d0', '#17123f', '#fffaf0');
const LINENS = [matter('#c9a7bf', '#ffe9c8', '#5a4384', '#fff8e8'), matter('#7f86c8', '#dfe0f6', '#2c2f70', '#fff4da'), matter('#d9a04a', '#ffe0a0', '#7a4058', '#fff3cc'), matter('#efe0d6', '#fff8e8', '#8f7fb4', '#ffffff')];
const nightKitchen = () => ground('kitchen of a stranger', spots(0.03, [1300, 480, 1100, 760, 0.42, 1.4]), [[0, '#0c0a2c'], [0.4, '#231a52'], [0.75, '#4d3a78'], [1, '#8a6a94']], { grain: 0.3 });
const bedroom = () => ground('bedroom of a stranger', spots(0.06, [1330, 250, 900, 640, 0.86, 1.4]), [[0, '#17113c'], [0.35, '#45285e'], [0.7, '#a3606e'], [1, '#f0ac72']], { grain: 0.28 });
/** Four folded pieces on top of each other. x, y = middle of the lowest edge, w = width */
function laundry(ctx, x, y, w, lamp, angle = 0) {
  scaled(ctx, x, y, w / 100, (c) => LINENS.forEach((cotton, i) => {
    const [low, wide] = [-i * 15.5, 50 - (i % 2) * 3];
    const near = [(lamp[0] - x) / (w / 100), (lamp[1] - y) / (w / 100)];
    part(c, even([[-wide, low, 1], [-wide - 4, low - 8], [-wide, low - 15, 1], [wide, low - 15, 1], [wide + 3, low - 8], [wide, low, 1]], 50, 0.5), cotton, near, { edge: 0.1, wrap: 0.5 });
    for (const y0 of [low - 5, low - 10]) form(c, plank(-wide + 2, y0, 2 * wide - 6, 0.8), rgba(cotton.dark, 0.7));
  }), angle);
}
const when = (s) => ({ opens: s.a - 0.1, leek: s.w('unpacked') - 1.15, eggs: s.w('unpacked') + 0.12, shut: s.w('put') - 0.35, over: s.w('put') - 0.22, down: s.w('laundry') + 0.05 });
function groceries(ctx, t, s, x0) {
  const { opens, leek, eggs, shut } = when(s);
  const { x, y, w, h } = FRIDGE;
  const open = s2(lin(opens, opens + 0.8, t)) * (1 - s2(lin(shut, shut + 0.45, t)));
  ctx.save();
  ctx.translate(x0, 0);
  form(ctx, plank(-200, -100, 2400, 1300), '#0c0a2c');
  ctx.save();
  ctx.globalAlpha *= 0.4 + 0.6 * open;
  lay(ctx, nightKitchen());
  ctx.restore();
  // their things: a window with a plant, hooks with somebody's bag
  part(ctx, plank(150, 96, 330, 330, 4), matter('#1a1a52', '#8a86c8', '#0a0a2c', '#fff0d0'), GLOW, { edge: 0.02 });
  form(ctx, plank(172, 118, 286, 286), '#1c2668', orb(380, 180, 190, '#5a78c8', 0.7));
  form(ctx, plank(309, 118, 12, 286), '#120f38');
  part(ctx, plank(130, 424, 370, 20, 4), GREY, GLOW, { edge: 0.1 });
  part(ctx, even([[368, 424, 1], [356, 350, 1], [444, 350, 1], [432, 424, 1]], 40, 0.2), DUSK.wood, GLOW, { edge: 0.08 });
  for (const [dx, dy, turn] of [[-54, -92, -0.9], [-18, -132, -0.25], [26, -128, 0.3], [62, -84, 0.95]]) part(ctx, limb(spline([[400, 352], [400 + dx * 0.4, 352 + dy * 0.7], [400 + dx, 352 + dy]], 14), [4, 14, 2], 26), matter('#2f5a68', '#e6e0b0', '#121a48', '#fffbe0'), GLOW, { edge: 0.1 + 0 * turn });
  // the floor, the light of the fridge lies on it
  form(ctx, plank(-200, 936, 2400, 300), '#0f0b33');
  form(ctx, [[x, 936], [x + w, 936], [x + w + 120, 1100], [x - 780, 1100]], null, sh(x + 120, 940, x - 620, 1080, '#ffe6b8', 0.75 * open));
  // the fridge: cream light, boards, what these people eat
  part(ctx, plank(x - 26, y - 26, w + 52, h + 32, 26), GREY, [x - 700, 300], { edge: 0.02, deep: 200 });
  form(ctx, plank(x, y, w, h, 8), '#d9c2b8', orb(x + w / 2, y + 190, 760, '#fffaf0', 0.95, 1.1), sh(x + w, 500, x + w - 150, 500, '#8a6f9f', 0.55));
  halo(ctx, x + w / 2, y + 260, 1100, '#ffe9c4', 0.6 * open, { grain: 0.4 });
  const boards = [y + 214, y + 430, y + 640];
  for (const by of boards) part(ctx, plank(x + 8, by, w - 16, 14, 3), matter('#b8c2e4', '#ffffff', '#6a70a8', '#ffffff'), [x + w / 2, 0]);
  const top = [x + w / 2, -100];
  part(ctx, plank(x + 246, boards[0] - 130, 74, 130, 12), matter('#7a86c8', '#e6ecff', '#3a3a86', '#ffffff'), top, { edge: 0.06 });
  part(ctx, plank(x + 334, boards[0] - 96, 84, 96, 10), matter('#d9983c', '#ffe9a8', '#8a4a3a', '#fffbe2'), top, { edge: 0.06 });
  part(ctx, oval([x + 488, boards[0] - 40], 62, 40, 0, 50), matter('#c9b6e0', '#fffaf0', '#6a5494', '#ffffff'), top, { edge: 0.04 });
  part(ctx, plank(x + 340, boards[2] - 150, 66, 150, 14), matter('#efe6da', '#ffffff', '#a493c0', '#ffffff'), top, { edge: 0.06 });
  food(ctx, 'tomato', x + 452, boards[2] - 40, 84, { lamp: top, shadow: 0 });
  food(ctx, 'lemon', x + 510, boards[2] - 32, 66, { lamp: top, shadow: 0 });
  part(ctx, plank(x + 18, boards[2] + 40, w - 36, 214, 12), matter('#c9b6d0', '#fff4e6', '#7a6aa8', '#ffffff'), top, { edge: 0.02 });
  // he takes one thing after the other out of the bag
  const [rx, ry, size] = [790, 966, 930]; // so near that his arm reaches the boards
  const goalLeek = [x + 84, boards[1] - 10];
  const goalEggs = [x + 60, boards[0] - 32];
  const bag = [rx + 178, ry - 470];
  const trip = (start) => ({ go: s2(lin(start + 0.24, start + 0.72, t)), back: s2(lin(start + 0.8, start + 1.1, t)), from: start });
  const [one, two] = [trip(leek), trip(eggs)];
  const now = t < eggs ? one : two;
  const goal = t < eggs ? goalLeek : goalEggs;
  const share = now.go * (1 - now.back);
  const hand = [mix(bag[0] + 10, goal[0] - 40, share), mix(bag[1] - 120, goal[1] - 34, share) - 60 * Math.sin(Math.PI * share)];
  const body = (p) => [((p[0] - rx) / size) * 1000, ((p[1] - ry) / size) * 1000];
  const things = (kind, trip0, goal0) => {
    const out = s2(clamp(trip0.go * 3)); // how far it has come out of the bag
    const at0 = trip0.back > 0 ? goal0 : [hand[0] + mix(kind === 'leek' ? -34 : -50, 40, out), hand[1] + mix(kind === 'leek' ? 6 : 86, 34, out)];
    if (kind === 'leek') { food(ctx, 'leek', at0[0] + 50, at0[1] - 6, 118, { angle: mix(-1.25, 0, clamp(trip0.go * 1.3)), lamp: GLOW, shadow: 0 }); return; }
    scaled(ctx, at0[0] + 43, at0[1] + 32, trip0.back > 0 ? 1 : mix(0.72, 1, out), (c) => { // in the bag it has to be narrower than the bag
      for (let i = 0; i < 4; i++) food(c, 'egg', -63 + i * 42, -56, 50, { lamp: [GLOW[0] - at0[0], GLOW[1] - at0[1]], shadow: 0 });
      part(c, plank(-95, -44, 190, 44, 8), matter('#9a86b0', '#ffeccc', '#43306c', '#fff8e0'), [GLOW[0] - at0[0] - 43, GLOW[1] - at0[1] - 32], { edge: 0.08 });
    });
  };
  if (one.back > 0) things('leek', one, goalLeek);
  if (two.back > 0) things('eggs', two, goalEggs);
  robotS(ctx, rx, ry, size, { who: SHELL.hall, lamp: GLOW, bow: 0.07 + 0.09 * share, nod: 0.06 + 0.1 * (1 - share), mind: 1, eye: 1, near: { to: body(hand), pose: blend('reach', 'cup', s2(lin(0.02, 0.22, share) * (1 - lin(0, 0.3, now.back)))), angle: mix(1.35, 0.1, clamp(share * 2.5)) }, far: { to: body([bag[0] - 50, bag[1] + 10]), pose: 'cup' } });
  // the bag he holds before him: what is still in it looks out
  const inBag = 0.3; // up to here a thing is still behind the paper
  if (one.back <= 0 && one.go < inBag) things('leek', one, goalLeek);
  if (t >= eggs && two.back <= 0 && two.go < inBag) things('eggs', two, goalEggs);
  const paper = matter('#a87a5c', '#ffdca6', '#4a2c56', '#fff0c8');
  const crease = 3 * Math.sin(t * 9) * (share < 0.2 ? 1 : 0);
  part(ctx, even([[bag[0] - 84, bag[1] - 104, 1], [bag[0] - 40, bag[1] - 118 + crease, 1], [bag[0] + 6, bag[1] - 100, 1], [bag[0] + 48, bag[1] - 118 - crease, 1], [bag[0] + 90, bag[1] - 102, 1], [bag[0] + 76, bag[1] + 108, 1], [bag[0] - 74, bag[1] + 108, 1]], 90, 0.1), paper, GLOW, { edge: 0.05, wrap: 0.5 });
  form(ctx, [[bag[0] - 30, bag[1] - 96], [bag[0] - 12, bag[1] + 100], [bag[0] - 24, bag[1] + 100]], rgba('#4a2c56', 0.5));
  if (one.back <= 0 && one.go >= inBag) things('leek', one, goalLeek);
  if (two.back <= 0 && two.go >= inBag) things('eggs', two, goalEggs);
  handOnBag(ctx, bag);
  // the door stands towards us, its inner side catches the light
  const swing = mix(0.05, 1.96, open);
  const free = [x + w - w * Math.cos(swing), 46 * Math.sin(swing)];
  const doorFace = [[x + w + 20, y - 24], [free[0], y - 24 - free[1]], [free[0], y + h + 4 + free[1] * 0.9], [x + w + 20, y + h + 4]];
  const inner = swing > Math.PI / 2; // its inner side shows from the moment it stands edge on
  part(ctx, doorFace, inner ? matter('#a89ac8', '#fff6e2', '#4c4080', '#ffffff') : GREY, inner ? [x + 100, 400] : [x - 900, 300], { edge: 0.03, deep: 260 });
  if (open > 0.85) for (const by of [y + 190, y + 420, y + 650]) part(ctx, [[x + w + 40, by], [free[0] - 26, by - 10], [free[0] - 26, by + 66], [x + w + 40, by + 58]], matter('#c9bce0', '#ffffff', '#6a5a9c', '#ffffff'), GLOW, { edge: 0.06 });
  if (open < 0.12) form(ctx, plank(x - 5, y - 10, 8, h), '#fff3d8');
  ctx.restore();
}
/** Fingers of the far hand on the near side of the bag */
function handOnBag(ctx, bag) {
  for (let i = 0; i < 3; i++) part(ctx, capsule([bag[0] + 78 - 2 * i, bag[1] + 44 + i * 19], [bag[0] + 48 - 2 * i, bag[1] + 48 + i * 19], 8, 7), SHELL.hall.shell, GLOW, { edge: 0.2 });
}
const LAMP_ON = [1330, 250];
const CHEST = { x: 1120, y: 470, w: 640, top: 486 };
function putAway(ctx, t, s, x0) {
  const { over, down } = when(s);
  ctx.save();
  ctx.translate(x0, 0);
  lay(ctx, bedroom());
  // a bed at the back, a crooked picture
  part(ctx, plank(-60, 560, 560, 420, 20), DUSK.dark, LAMP_ON, { edge: 0.03 });
  part(ctx, even([[-80, 700, 1], [120, 640], [420, 668], [520, 720], [530, 960, 1], [-80, 960, 1]], 70, 0.5), matter('#6d5a9c', '#f0b48c', '#251b56', '#ffe2b0'), LAMP_ON, { edge: 0.04 });
  part(ctx, even([[-90, 620, 1], [60, 588], [190, 612], [200, 690], [-90, 700, 1]], 60, 0.5), matter('#b79ac0', '#ffd9a8', '#4a3a7c', '#fff0d0'), LAMP_ON, { edge: 0.06 });
  scaled(ctx, 700, 250, 1, (c) => {
    part(c, plank(-150, -110, 300, 220, 3), GOLD, [600, 0], { edge: 0.03 });
    form(c, plank(-132, -92, 264, 184), '#3a3f86', sh(0, 92, 0, -92, '#e8a080', 0.7));
    form(c, [[-132, 92], [-132, 30], [-60, -40], [0, 20], [50, -20], [132, 50], [132, 92]], '#241c58');
  }, -0.06);
  form(ctx, plank(-200, 948, 2700, 300), '#231648', sh(1500, 940, 700, 1000, '#c8785e', 0.6));
  // the lamp, the one light of this room
  halo(ctx, ...LAMP_ON, 620, '#ffcf80', 0.75, { grain: 0.4 });
  const { x, y, w, top } = CHEST;
  part(ctx, plank(1450, 330, 26, 150, 6), GOLD, LAMP_ON);
  part(ctx, oval([1463, 480], 70, 16), GOLD, LAMP_ON);
  part(ctx, [[1380, 340], [1546, 340], [1508, 190], [1418, 190]], matter('#ffd98a', '#fff6d8', '#e8a050', '#fffdf0'), [1463, 600], { edge: 0.04, wrap: 0.8 });
  // the chest with its open drawer
  part(ctx, plank(x, y, w, 470, 10), DUSK.wood, LAMP_ON, { edge: 0.02, deep: 260 });
  part(ctx, plank(x - 22, y - 8, w + 44, 26, 6), DUSK.wood, LAMP_ON, { edge: 0.2 });
  for (const dy of [170, 316]) {
    part(ctx, plank(x + 26, y + dy, w - 52, 126, 6), matter('#8a5a5e', '#ffbe84', '#3c2454', '#ffe6b8'), LAMP_ON, { edge: 0.03, deep: 160 });
    for (const kx of [x + 170, x + w - 170]) part(ctx, oval([kx, y + dy + 62], 15), GOLD, LAMP_ON, { edge: 0.2 });
  }
  form(ctx, plank(x + 26, y + 26, w - 52, 122, 4), '#1a1040');
  const [fx, fy, fw] = [x - 16, y + 108, w + 32]; // the front of the open drawer
  form(ctx, [[x + 26, y + 34], [x + w - 26, y + 34], [fx + fw, fy], [fx, fy]], '#2a1848', sh(x + w / 2, y + 30, x + w / 2, fy, '#7a4050', 0.6));
  // he comes round the corner with the pile and lays it in
  const walk = s2(lin(over - 0.1, down - 0.1, t));
  const [rx, ry, size] = [mix(200, 850, walk), 976, 950];
  const lay0 = s2(lin(down - 0.12, down + 0.36, t));
  const pile = [mix(rx + 262, x + 262, lay0), mix(ry - 508, fy + 10, lay0) - 70 * Math.sin(Math.PI * lay0) + 4 * Math.sin(t * 9) * (1 - lay0)];
  const body = (p) => [((p[0] - rx) / size) * 1000, ((p[1] - ry) / size) * 1000];
  const gone = s2(lin(down + 0.36, down + 0.56, t));
  const step = { ph: (650 * walk) / (0.56 * size), amp: Math.sin(Math.PI * walk) };
  const front = () => {
    part(ctx, plank(fx, fy, fw, 122, 6), matter('#9a6464', '#ffc88c', '#442858', '#ffecc0'), LAMP_ON, { edge: 0.04, deep: 160 });
    for (const kx of [fx + 160, fx + fw - 160]) part(ctx, oval([kx, fy + 62], 17), GOLD, LAMP_ON, { edge: 0.2 });
  };
  if (lay0 > 0.7) laundry(ctx, ...pile, 210, LAMP_ON);
  if (lay0 > 0.7) front();
  robotS(ctx, rx, ry, size, { who: SHELL.hall, lamp: LAMP_ON, ...step, bow: 0.06 + 0.12 * lay0 * (1 - gone), nod: 0.12, mind: 1, eye: 1, near: { to: body([pile[0] - 40 - 150 * gone, pile[1] + 14 - 60 * gone]), pose: 'flat', angle: 0 }, far: { to: body([pile[0] - 10 - 180 * gone, pile[1] + 14]), pose: 'flat' } });
  if (lay0 <= 0.7) { front(); laundry(ctx, ...pile, 210, LAMP_ON, 0.02 * Math.sin(t * 8)); }
  ctx.restore();
}
function strangersFlat(ctx, t, s) {
  const pan = s2(lin(when(s).over, when(s).over + 0.62, t)) * NEXT_ROOM;
  if (pan < 2100) groceries(ctx, t, s, -pan);
  if (pan > 0) {
    putAway(ctx, t, s, NEXT_ROOM - pan);
    const x = WALL[0] - pan;
    form(ctx, plank(x, -100, WALL[1], 1300), '#0d0930', sh(x, 0, x + 60, 0, '#8a6a94', 0.6), sh(x + WALL[1], 0, x + WALL[1] - 70, 0, '#d98a62', 0.7));
  }
}
/** The bright hem of the long table stands up, and it is the gap of light in a door: it opens to both sides, and the stranger's kitchen lies behind it */
export const hemToFridge = {
  k: 'fn', lead: 0.5, dur: 1.0,
  fn(ctx, u, before, after) {
    if (u >= 1) return after(ctx);
    const turn = s2(lin(0.04, 0.56, u));
    const [x, y] = [mix(900, FRIDGE.x - 1, turn), mix(763, FRIDGE.y + FRIDGE.h / 2, turn)];
    const rot = (turn * Math.PI) / 2;
    const gap = 1330 * lin(0.26, 0.9, u) ** 2.1; // half as wide as the gap, at the end past the corners
    const only = (draw, ...bands) => { // draws just the parts of a picture that lie in these bands along the light, [from, to] beside it
      ctx.save();
      ctx.beginPath();
      for (const [low, high] of bands) trace(ctx, put(plank(-2600, low, 5200, high - low), [x, y], rot));
      ctx.clip();
      draw(ctx);
      ctx.restore();
    };
    const old = (c) => { before(c); everything(c, rgba('#0c0a2c', 0.45 * s2(lin(0.04, 0.4, u)))); };
    if (gap <= 4) old(ctx);
    else {
      if (gap < 1300) only(old, [-2600, 1 - gap], [gap - 1, 2600]);
      only(after, [-gap, gap]);
    }
    if (u <= 0) return undefined;
    // the light itself: first the whole gap, then its two edges
    const bright = lin(0, 0.12, u);
    const full = 1 - lin(8, 150, gap);
    scaled(ctx, x, y, 1, (c) => {
      if (full > 0) form(c, plank(-2600, -gap - 4, 5200, 2 * gap + 8), rgba('#fff3d8', bright * full));
      for (const side of [-1, 1]) {
        form(c, plank(-2600, side * gap - 4, 5200, 8), rgba('#fff3d8', bright));
        form(c, plank(-2600, side > 0 ? gap : -gap - 150, 5200, 150), null, sh(0, side * gap, 0, side * (gap + 150), '#ffe0a8', 0.6 * bright));
      }
    }, rot);
    return undefined;
  },
};

// ── 1.14, 1.15: a thousand rings, then not a single one ──
const BOARD_LAMP = [300, -500];
const BESIDE = 2140; // px from the board to the other table
const RING = 92;
const practised = () => art('practice board', W + 240, H + 240, (c) => {
  c.translate(120, 120);
  for (let i = -1; i < 6; i++) part(c, plank(-120, i * 216 + 8, W + 240, 214, 4), matter('#c99a7e', '#ffe6bc', '#7a4a6a', '#fff4dc'), [BOARD_LAMP[0], BOARD_LAMP[1]], { edge: 0.02, wrap: 0.8, dark: 0.16, shade: 0.6, deep: 900 });
  for (let i = 0; i < 46; i++) { // the grain of the wood
    const [y, x] = [(i * 211) % 1300 - 90, (i * 533) % 1900 - 100];
    form(c, limb(spline([[x, y], [x + 190, y + 7 * Math.sin(i)], [x + 460, y + 3]], 14), [0.6, 2.2, 0.6], 26), rgba('#7a4a5a', 0.34));
  }
  type(c, 'PRACTICE', 965, 645, { size: 420, align: 'center', color: '#fff0d4', a: 0.75 });
  type(c, 'PRACTICE', 960, 638, { size: 420, align: 'center', color: '#5c3352' });
  for (let i = 0; i < 330; i++) { // hundreds of rings, golden angle over the board so that no row shows
    const [x, y] = [((i * 0.754877) % 1) * 2160 - 120, ((i * 0.569840) % 1) * 1300 - 110];
    cupRing(c, x, y, RING * (0.96 + 0.08 * ((i * 0.37) % 1)), { gap: i * 2.4, colour: i % 5 ? '#6b3a3f' : '#8a5a34', alpha: 0.24 + 0.34 * ((i * 0.618) % 1) });
  }
}, 1);
const fresh = () => art('table without a ring', W + 240, H + 240, (c) => {
  c.translate(120, 120);
  part(c, plank(-120, -120, W + 240, H + 240), matter('#584a92', '#f2c0a2', '#241c58', '#ffe6cc'), BOARD_LAMP, { edge: 0, wrap: 0.85, dark: 0.5 });
  for (let i = 0; i < 16; i++) form(c, limb(spline([[(i * 733) % 1900 - 100, (i * 97) % 1200 - 40], [(i * 733) % 1900 + 200, (i * 97) % 1200 - 34], [(i * 733) % 1900 + 520, (i * 97) % 1200 - 42]], 14), [0.5, 1.8, 0.5], 24), rgba('#2a1f60', 0.4));
  type(c, 'NEW PLACE', 965, 345, { size: 250, align: 'center', color: '#fff0d4', a: 0.6 });
  type(c, 'NEW PLACE', 960, 339, { size: 250, align: 'center', color: '#2a1c56' });
}, 1);
/** Where the cup goes down: [moment, x, y] in the first picture, the last one lies on the new table */
const stamps = (s) => [[s.a + 0.42, 640, 760], [s.w('extra') - 0.02, 1180, 800], [s.w('practice') + 0.3, 860, 330], [s.w('chores') + 0.05, 1420, 560], [s.w('beforehand') - 0.02, 1050, 640], [s.w('house') + 0.04, BESIDE + 980, 640]];
function rings(ctx, t, s) {
  const list = stamps(s);
  const go = s.r('1.15') - 0.42;
  const pan = s2(lin(go, go + 0.72, t)) * BESIDE;
  const slow = 14 * (t - s.a);
  ctx.save();
  ctx.translate(-pan - slow, 0);
  if (pan < BESIDE - 40) ctx.drawImage(practised(), -120, -120);
  if (pan > 0) {
    form(ctx, plank(W + 60, -120, 160, H + 240), '#0d0930');
    ctx.drawImage(fresh(), BESIDE - 60, -120, W + 300, H + 240);
    form(ctx, plank(BESIDE - 60, -120, 40, H + 240), null, sh(BESIDE - 60, 0, BESIDE - 10, 0, '#ffe6cc', 0.8));
  }
  // every place the cup has been leaves one more
  list.forEach(([time, x, y], i) => { if (t > time + 0.12) cupRing(ctx, x, y, RING, { gap: 0.7 + i, colour: i === 5 ? '#fff0d4' : '#4a2230', alpha: i === 5 ? 0.95 : 0.85 }); });
  const next = list.findIndex(([time]) => t < time);
  const to = list[next < 0 ? 5 : next];
  const from = list[Math.max(0, (next < 0 ? 6 : next) - 1)];
  const off = next < 0 ? s2(lin(to[0] + 0.26, to[0] + 0.72, t)) : 0; // from the last ring it goes away
  const share = next <= 0 ? (next < 0 ? 1 : s2(lin(s.a - 0.35, to[0], t))) : s2(lin(from[0] + 0.16, to[0], t));
  const start = next === 0 ? [0, 1300, 1080] : from;
  const [x, y] = [mix(start[1], to[1], share) + 420 * off, mix(start[2], to[2], share) + 330 * off];
  const lift = Math.sin(Math.PI * share) * (next < 0 ? 0 : 1) + off;
  const size = 1 + 0.1 * Math.min(1, lift);
  form(ctx, oval([x - 26 - 50 * lift, y + 34 + 70 * lift], 118 * size, undefined, 0, 60), rgba('#1a0f3a', mix(0.55, 0.28, clamp(lift))));
  const reach = 1.9;
  handT(ctx, x + 262 * size, y + 150 * size, reach * size, { who: SHELL.hall, pose: 'grab', angle: Math.PI + 0.5, mirror: true, lamp: [BOARD_LAMP[0] + pan, BOARD_LAMP[1]], arm: 620, armR: [31, 50] });
  cupTop(ctx, x, y, 116 * size, { angle: 0.52, coffee: 1, lamp: [x - 700, y - 900], shadow: 0 });
  for (let i = 0; i < 3; i++) part(ctx, capsule([x + 128 * size + 6 * i, y + (18 + 34 * i) * size], [x + 74 * size + 5 * i, y + (8 + 32 * i) * size], 15 * size, 12 * size), SHELL.hall.shell, [x - 700, y - 900], { edge: 0.12 });
  ctx.restore();
}
/** The ring on the new table, for the way back to the long one */
export const firstRing = (t, s) => { const [, x, y] = stamps(s)[5]; return [x - BESIDE - 14 * (t - s.a), y, RING, 1]; };
/** The towel on top of the pile, seen from above, is the board */
const towelToBoard = {
  k: 'fn', lead: 0.42, dur: 1.05,
  fn(ctx, u, before, after) {
    const from = [CHEST.x + 262, 440, 105];
    flight(ctx, u, before, after, {
      a: from, b: [960, 540, 1080], m: [960, 540, 1280], edge: (r) => plank(-r, -r * 0.6, 2 * r, r * 1.2, 4),
      carrier(c, [x, y, r], v) {
        const a = lin(0.02, 0.14, v) * (1 - lin(0.5, 0.72, v));
        if (a <= 0) return;
        const tall = r * mix(0.3, 1.2, s2(lin(0, 0.45, v)));
        ghost(c, a, (d) => {
          part(d, plank(x - r, y - tall / 2, 2 * r, tall, 0.05 * r), LINENS[3], [x - 600, y - 900], { edge: 0.03, dark: 0.3 });
          for (const k of [-0.36, 0.36]) form(d, plank(x - r, y + k * tall, 2 * r, 0.018 * r), rgba('#c99a7e', 0.8));
        });
      },
    });
  },
};
export const home = (onwards) => [
  { id: '1.13', draw: strangersFlat, out: towelToBoard },
  { id: '1.14', draw: rings, out: onwards },
];
