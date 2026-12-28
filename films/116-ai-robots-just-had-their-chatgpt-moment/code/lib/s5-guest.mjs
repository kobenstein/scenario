// 5.01 to 5.10: your first chat sits on a kitchen chair like a guest, makes things up, loses its thread, gets a cup all the same, and behind you the lid begins to rattle.
import { at, bk, even, form, halo, limb, lin, memo, mix, P, personS, plate, prng, q4, ring, s2, scaled, sh, spline, type, W, xo } from '../../../../bausatz/index.mjs';
import { along, blend, capsule, CAST, cup, elbow, GOLD, handS, kernel, matter, mindDisc, oval, palmOf, part, plank, popped, put, skillet, steam } from './signs.mjs';
import { flight, ghostDisc, moon, pool, stars, WOOD } from './s4.mjs';
import { PIN } from './s4-people.mjs';

// ── the guest ──
const GLOW = matter('#35bfe0', '#d8fbff', '#0c5c8e', '#ffffff');
const BUBBLE = even([[-132, -36], [-112, -128], [0, -160], [112, -128], [132, -36], [112, 56], [24, 84], [-36, 84, 1], [-104, 132, 1], [-80, 72, 1], [-116, 48]], 150, 0.5);
/** The ring on the guest in his own units, 100 = a bit less than half his width */
const EYE = [-34, -48, 44];
/**
 * The speech bubble as somebody who listens. x, y = what he sits on (his lower edge), size = px per unit, lean in radians: − = towards the person on the left · squash 0..1 = he makes himself small · on = his light
 * Returns the ring as [x, y, r] in the picture
 */
export function guest(ctx, x, y, size, { lean = 0, squash = 0, on = 1, turn = 0, t = 0 } = {}) {
  const breath = 1 + 0.012 * Math.sin(t * 2);
  const [sx, sy] = [size * (1 + 0.16 * squash), size * breath * (1 - 0.18 * squash)];
  const place = (points) => put(points.map(([px, py]) => [px * sx, (py - 84) * sy]), [x, y], lean);
  const [cx, cy] = place([[0, -40]])[0];
  halo(ctx, cx, cy, 380 * size, P.c2, 0.75 * on, { grain: 0.3 });
  const outline = place(BUBBLE);
  part(ctx, outline, GLOW, [cx - 60 * size, cy - 400 * size], { edge: 0.03, wrap: 0.55, dark: 0.45 });
  halo(ctx, cx - 20 * size, cy - 10 * size, 130 * size, '#ffffff', 0.3 * on, { grain: 0.3 });
  const [ex, ey] = place([EYE])[0];
  mindDisc(ctx, ex, ey, EYE[2] * size, { on, turn, lamp: [cx, cy - 900], glow: false });
  return [ex, ey, EYE[2] * size];
}

// ── the kitchen at night ──
const nightKitchen = () => memo('kitchen of the first chat', () => plate(W + 200, 1280, (x, y) => 0.06 + 0.86 * Math.exp(-((Math.hypot((x - 1420) / 900, (y - 620) / 600)) ** 1.5)), [[0, '#060821'], [0.35, '#0b1a4c'], [0.7, '#135a86'], [1, '#2a9ab8']], { grain: 0.28 }));
const PAN = { x: 960, y: 588, w: 190 };
const SHELF = 455; // height of the board over the stove
/** The wall behind the stove: tiles, and a board with a few jars at its ends */
function tiled(ctx, lamp, hot) {
  const random = prng(507);
  for (let row = 0; row < 9; row++) {
    for (let i = 0; i < 8; i++) {
      const shine = random();
      form(ctx, plank(690 + i * 68 + (row % 2) * 34, 244 + row * 40, 65, 37, 3), `rgba(${shine > 0.8 ? '126,214,236' : '70,150,196'},${0.1 + 0.16 * shine})`);
    }
  }
  if (hot > 0) halo(ctx, PAN.x, PAN.y - 60, 330, P.amber, 0.42 * hot, { grain: 0.4 });
  const under = [mix(lamp[0], PAN.x, hot), mix(lamp[1], PAN.y + 300, hot)];
  form(ctx, plank(700, SHELF + 11, 520, 16), null, sh(960, SHELF + 11, 960, SHELF + 30, '#060821', 0.6));
  for (const x of [738, 1182]) part(ctx, [[x - 4, SHELF + 8], [x + 4, SHELF + 8], [x + 4, SHELF + 44], [x - 4, SHELF + 44]], GOLD, under);
  part(ctx, plank(700, SHELF, 520, 11, 2), WOOD.warm, under, { edge: 0.12 });
  for (const [x, w, h, colour] of [[714, 22, 44, '#c8674f'], [739, 18, 32, '#4d8f7a'], [1180, 20, 36, '#c9a24a'], [1204, 22, 50, '#8a5fa6']]) {
    form(ctx, plank(x - w / 2, SHELF - h * 0.72, w, h * 0.72, 2), colour, sh(x - w / 2, 0, x + w / 2, 0, '#1b1a50', 0.6));
    part(ctx, plank(x - w / 2, SHELF - h, w, h, 4), matter('#3f86a8', '#c8f4fc', '#14386a', '#ffffff'), under, { s: 0.7 });
    part(ctx, plank(x - w / 2 - 1, SHELF - h - 5, w + 2, 7, 2), GOLD, under);
  }
}
/** Wall, cupboards, window and the stove with the pan. rattle 0..1 = the lid cannot lie still · hot 0..1 */
function kitchen(ctx, t, { rattle = 0, hot = 0, kick = 0 } = {}) {
  ctx.drawImage(nightKitchen(), -100, -100);
  const lamp = [1500, 560];
  const wood = matter('#15235e', '#3c8fb4', '#080c30', '#a8ecfa');
  // the window
  part(ctx, plank(96, 96, 300, 330, 6), wood, lamp);
  form(ctx, plank(112, 112, 268, 298), '#0d1a58', sh(112, 410, 380, 112, '#2a49a8', 0.7));
  ctx.save();
  ctx.beginPath();
  ctx.rect(112, 112, 268, 298);
  ctx.clip();
  stars(ctx, t, {});
  moon(ctx, 300, 190, 34, { glow: 0.7 });
  ctx.restore();
  for (const bar of [[240, 112, 12, 298], [112, 252, 268, 12]]) form(ctx, plank(...bar), '#0a1244');
  // cupboards above, the hood in the middle
  for (const x of [470, 640, 1140, 1310, 1480, 1650]) {
    part(ctx, plank(x, -60, 162, 300, 4), wood, lamp, { edge: 0.02, wrap: 0.5 });
    form(ctx, plank(x + 18, -40, 126, 258, 3), null, sh(x + 144, 0, x + 30, 0, '#070b30', 0.6));
    part(ctx, oval([x + (x < 960 ? 138 : 24), 196], 7), GOLD, lamp);
  }
  part(ctx, [[830, 240], [1110, 240], [1080, 120], [1000, 60], [1000, -80], [930, -80], [930, 60], [860, 120]], wood, lamp, { edge: 0.03 });
  tiled(ctx, lamp, hot);
  // the counter with the stove
  part(ctx, plank(-100, 600, W + 200, 26), matter('#1c2f70', '#58c1de', '#0a1038', '#d2f7ff'), lamp, { edge: 0.05 });
  part(ctx, plank(-100, 626, W + 200, 500), wood, lamp, { edge: 0, wrap: 0.4, deep: 400 });
  for (let x = -40; x < W; x += 236) if (Math.abs(x + 118 - 960) > 130) form(ctx, plank(x, 660, 206, 420, 4), null, sh(x + 206, 0, x + 40, 0, '#070b30', 0.55));
  part(ctx, plank(820, 596, 280, 430, 4), matter('#0f1746', '#4fa4c4', '#060822', '#c4f2ff'), lamp, { edge: 0.02 });
  for (let i = 0; i < 4; i++) part(ctx, oval([862 + i * 66, 640], 11), GOLD, lamp);
  if (hot > 0) {
    halo(ctx, PAN.x, PAN.y + 4, 170, P.amber, 0.7 * hot, { flat: 0.4, grain: 0.3 });
    for (let i = -4; i < 5; i++) form(ctx, even([[PAN.x + i * 17 - 6, PAN.y + 8, 1], [PAN.x + i * 17, PAN.y - 9 - 4 * Math.sin(t * 15 + i * 2), 1], [PAN.x + i * 17 + 6, PAN.y + 8, 1]], 16), i % 2 ? '#7fd0ff' : P.g2);
  }
  const jump = rattle * Math.abs(Math.sin(t * 19)) * 4;
  skillet(ctx, PAN.x, PAN.y, PAN.w, { lamp: hot > 0.3 ? [PAN.x + 300, PAN.y + 500] : lamp, lid: [6 * kick, -jump - 1 - 30 * kick, 0.07 * rattle * Math.sin(t * 23) + 0.34 * kick], hot, flip: true });
}
const CHAIR = matter('#7a4a4a', '#ffd2a0', '#2c1c50', '#e8fbff');
/** A kitchen chair from the side. x = middle of the seat, floor, seat = heights in px, back −1 = its back is on the left */
function chair(ctx, x, floor, seat, back, lamp, tilt = 0) {
  ctx.save();
  const foot = x + back * 92;
  ctx.translate(foot, floor);
  ctx.rotate(tilt);
  ctx.translate(-foot, -floor);
  for (const [a, b] of [[[x + back * 80, seat], [x + back * 96, floor]], [[x - back * 80, seat], [x - back * 90, floor]]]) part(ctx, capsule(a, b, 11, 8), CHAIR, lamp);
  part(ctx, capsule([x + back * 80, seat], [x + back * 112, seat - 300], 12, 10), CHAIR, lamp);
  for (const up of [130, 210, 286]) part(ctx, capsule([x + back * (82 + up * 0.1), seat - up], [x + back * (60 + up * 0.1), seat - up + 6], 13, 11), CHAIR, lamp);
  part(ctx, plank(x - 102, seat - 10, 204, 26, 8), CHAIR, lamp, { edge: 0.1 });
  ctx.restore();
  return (draw) => {
    ctx.save();
    ctx.translate(foot, floor);
    ctx.rotate(tilt);
    ctx.translate(-foot, -floor);
    draw(ctx);
    ctx.restore();
  };
}
const FLOOR = 1022;
const TABLE = matter('#8a5a4a', '#bff3ff', '#2a1c50', '#ffffff');
/** 5.01 to 5.03: you on the left, the guest on the right, between you a small table with your cup */
function chat(ctx, t, s, { visitor = true } = {}) {
  const wakes = at(t, s.w('chatgpt') - 0.2, 0.6, s2);
  const laugh = s2(lin(s.w('laughed') - 0.3, s.w('laughed') + 0.05, t)) * (1 - s2(lin(s.w('uneasy') - 1.1, s.w('uneasy') - 0.6, t)));
  const [over, closer] = [s2(lin(s.r('5.03') + 0.05, s.r('5.03') + 0.65, t)), s2(lin(s.w('uneasy') - 0.15, s.w('uneasy') + 0.4, t))];
  const push = q4(lin(s.r('5.02') - 0.5, s.r('5.02') + 0.3, t)) * (1 - q4(lin(s.r('5.03') - 0.3, s.r('5.03') + 0.5, t)));
  const zoom = 1 + 0.42 * push + 0.03 * lin(s.a, s.r('5.02'), t) + 0.16 * closer;
  const aim = [mix(960, 640, push), mix(560, 600, push)];
  scaled(ctx, 960 - aim[0] * zoom, 560 - aim[1] * zoom, zoom, (c) => {
    kitchen(c, t);
    const light = [1380 - 160 * over, 560];
    halo(c, 700, 1010, 1100, P.c2, 0.3, { flat: 0.2, grain: 0.5 });
    form(c, plank(-160, FLOOR - 16, W + 320, 400), '#0a1244', sh(1300, FLOOR, 200, FLOOR, '#1f7fa6', 0.6));
    // the guest's chair and the guest
    pool(c, 1400, FLOOR + 6, 190, 18, 0.6);
    chair(c, 1410, FLOOR, 800, 1, light);
    const lean = -0.06 + 0.05 * Math.sin(t * 1.3) * (1 - over) - 0.3 * over - 0.2 * closer + 0.05 * laugh * Math.sin(t * 13);
    const at0 = [1402 - 90 * over - 90 * closer, 792 - 26 * over - 16 * closer - 9 * laugh * Math.abs(Math.sin(t * 13))];
    if (visitor) guest(c, ...at0, 1.72 * (1 + 0.06 * over + 0.08 * closer), { lean, t, on: mix(0.55, 1, wakes), turn: t * 0.4, squash: 0.3 * laugh * Math.abs(Math.sin(t * 13)) });
    // you
    const tilt = -0.2 * laugh * (1 + 0.12 * Math.sin(t * 11)) - 0.11 * over - 0.06 * closer;
    pool(c, 500, FLOOR + 6, 200, 18, 0.6);
    const onChair = chair(c, 500, FLOOR, 804, -1, light, tilt);
    onChair((q) => {
      personS(q, 512, FLOOR, 830, { ...CAST.you, t, sit: 1, arms: laugh > 0.4 ? 'open' : 'desk', act: 0.7 * laugh, nod: 0.95 * laugh - 0.12 * over + 0.04 * Math.sin(t * 13) * laugh, lean: 0.3 * laugh + 0.7 * over, turn: 1, l: 0.05, r: 1, front: 0.5 + 0.4 * over });
    });
    if (over > 0) halo(c, 640, mix(1000, 470, over), mix(240, 460, over), P.c1, 0.2 * over + 0.1 * closer, { grain: 0.4 }); // his light climbs up on you
    // the table with your cup
    for (const x of [770, 1130]) part(c, capsule([x, 720], [x + (x < 900 ? -16 : 16), FLOOR], 14, 10), TABLE, light);
    part(c, plank(706, 702, 490, 30, 8), TABLE, light, { edge: 0.06 });
    cup(c, 800, 704, 92, { lamp: light, coffee: 0.8, flip: true });
    steam(c, 800, 620, 120, t, { strength: 0.5, colour: '#bfeefa' });
  });
}
/** Where his ring is while he still sits quietly: he breathes and rocks a little, so it is never in the same place */
function ringAt(t, s) {
  const zoom = 1 + 0.03 * lin(s.a, s.r('5.02'), t);
  const breath = 1 + 0.012 * Math.sin(t * 2);
  const [x, y] = put([[EYE[0] * 1.72, (EYE[1] - 84) * 1.72 * breath]], [1402, 792], -0.06 + 0.05 * Math.sin(t * 1.3))[0];
  return [960 + (x - 960) * zoom, 560 + (y - 560) * zoom, EYE[2] * 1.72 * zoom];
}
const pinToRing = (next) => ({
  k: 'fn', lead: 0.5, dur: 1.25,
  fn(ctx, u, before, after, t) {
    flight(ctx, u, before, after, {
      a: PIN, b: ringAt(t, next.s), m: [1010, 500, 330],
      carrier: (c, [x, y, r], v) => ghostDisc(c, lin(0, 0.12, v) * (1 - lin(0.9, 1, v)), [x, y, r], { turn: t * 0.4, lamp: [x - 500, y - 900] }),
    });
  },
});

// ── 5.04: what it made up ──
const FISH = matter('#e59a3c', '#ffe9a8', '#8a3f4a', '#fffbe0');
const inside = () => memo('inside of the guest', () => plate(W + 200, 1280, (x, y) => 1 - Math.hypot((x - 1060) / 1250, (y - 520) / 800) ** 1.5, [[0, '#063a68'], [0.4, '#0f7ba6'], [0.75, '#4cc6e2'], [1, '#c4f5fb']], { grain: 0.24 }));
function fish(ctx, t, s) {
  ctx.drawImage(inside(), -100, -100);
  // a hall with arches, all in the light of the guest
  for (const [x, w] of [[150, 300], [560, 240], [1360, 240], [1770, 300]]) form(ctx, even([[x - w / 2, 900, 1], [x - w / 2, 330], [x, 330 - w * 0.55], [x + w / 2, 330], [x + w / 2, 900, 1]], 80, 0.5), 'rgba(6,70,116,.34)');
  form(ctx, plank(-120, 880, W + 240, 400), '#0b6a96', sh(960, 880, 960, 1080, '#063a68', 0.8));
  const lamp = [700, -300];
  for (const x of [330, 640, 1280, 1590]) { // a rope keeps visitors at a distance
    part(ctx, capsule([x, 900], [x, 690], 9), GOLD, lamp);
    part(ctx, oval([x, 676], 19), GOLD, lamp);
  }
  pool(ctx, 980, 900, 380, 30, 0.35, '#063a68');
  const stone = matter('#e8eef2', '#ffffff', '#6fb0cc', '#ffffff');
  part(ctx, plank(690, 590, 540, 44, 6), stone, lamp, { edge: 0.05 });
  part(ctx, plank(724, 634, 472, 262), stone, lamp, { edge: 0.02, wrap: 0.5 });
  part(ctx, plank(786, 686, 348, 136, 8), GOLD, lamp, { edge: 0.03 });
  type(ctx, 'FACT', 960, 796, { size: 126, align: 'center', color: '#1a2358', sp: 6 });
  // it walks up and down as if nothing were wrong
  const go = lin(s.a - 0.6, s.b + 0.5, t);
  const x = mix(830, 1090, go);
  const step = go * 5.4 * Math.PI;
  const bob = 10 * Math.abs(Math.sin(step));
  for (const [phase, far] of [[Math.PI, 1], [0, 0]]) {
    const swing = Math.sin(step + phase);
    const foot = [x - 10 + far * 30 + 58 * swing, 580 - 30 * Math.max(0, Math.cos(step + phase))];
    const hip = [x - 10 + far * 30, 440 - bob];
    const knee = elbow(hip, foot, 80, 78, -1);
    const skin = far ? matter('#b96a3a', '#f0b878', '#5a2a48') : FISH;
    part(ctx, limb([hip, knee, foot], [21, 15, 12], 40), skin, lamp, { edge: 0.1 });
    part(ctx, even([[foot[0] - 20, foot[1] + 10, 1], [foot[0] - 18, foot[1] - 14], [foot[0] + 16, foot[1] - 12], [foot[0] + 52, foot[1] + 4], [foot[0] + 50, foot[1] + 11, 1]], 30), matter('#232a6a', '#8fa0f0', '#0d1040', '#e6ecff'), lamp);
  }
  ctx.save();
  ctx.translate(x, 370 - bob);
  ctx.rotate(-0.14 + 0.03 * Math.sin(step * 2));
  const near = [lamp[0] - x, lamp[1] - 370];
  part(ctx, even([[-150, 0], [-250, -86, 1], [-226, 0], [-250, 92, 1]], 50, 0.4), FISH, near, { edge: 0.08 });
  part(ctx, even([[-60, -88], [0, -160, 1], [70, -84]], 40), FISH, near, { edge: 0.1 });
  part(ctx, even([[-176, 0], [-80, -88], [60, -98], [176, -40], [214, 12], [168, 58], [40, 96], [-90, 78]], 110), FISH, near, { edge: 0.05, wrap: 0.5 });
  for (let row = 0; row < 3; row++) for (let i = 0; i < 4; i++) form(ctx, limb(spline([[-92 + i * 44 + (row % 2) * 20, -46 + row * 42], [-78 + i * 44 + (row % 2) * 20, -30 + row * 42], [-92 + i * 44 + (row % 2) * 20, -12 + row * 42]], 8), [2, 4, 2], 14), 'rgba(120,50,70,.5)');
  part(ctx, even([[20, 30], [-50, 62], [-64, 100, 1], [10, 78]], 40), matter('#f3c060', '#fff2c0', '#9a4a4a', '#fffbe0'), near);
  form(ctx, oval([146, -18], 17), '#fffbe8');
  form(ctx, oval([152, -20], 9), '#1a1f55');
  form(ctx, limb(spline([[204, 26], [176, 34], [160, 24]], 8), [2, 4, 2], 14), '#7a2f46');
  ctx.restore();
}
const BODY_AT = [1402 - 180, 792 - 42 - 200, 150];
const guestEdge = (r) => put(BUBBLE, [0, r * 0.25], -0.2, (r * 1.06) / 100);
const intoGuest = () => ({
  k: 'fn', lead: 0.6, dur: 0.85,
  fn(ctx, u, before, after) { flight(ctx, u, before, after, { a: BODY_AT, b: [960, 540, 620], m: [960, 520, 560], edge: guestEdge, swap: 0.16 }); },
});

// ── 5.05 to 5.10: the thread, the cup, the lid ──
const SEAT = [1500, 812];
const BENCH = 716;
/** The wool: a round of yarn that turns as it rolls. x, y = where it lies */
function wool(ctx, x, y, r, turn, lamp) {
  const yarn = matter('#4cc6e2', '#e0fcff', '#126a96', '#ffffff');
  part(ctx, oval([x, y - r], r, undefined, 0, 60), yarn, lamp, { edge: 0.08 });
  for (let i = 0; i < 7; i++) {
    const a = turn + i * 0.46;
    const [dx, dy] = [Math.cos(a), Math.sin(a)];
    const off = (i - 3) * r * 0.25;
    const half = Math.sqrt(Math.max(0, r * r * 0.92 - off * off));
    form(ctx, limb(spline([[x - dy * off - dx * half, y - r + dx * off - dy * half], [x - dy * off * 1.4, y - r + dx * off * 1.4], [x - dy * off + dx * half, y - r + dx * off + dy * half]], 10), [1.4, 2.6, 1.4], 20), '#0f5f8a');
  }
}
/** The scarf: rows of writing. long = its length in px, below it loses its stitches */
function scarf(ctx, x, y, wide, long, t, lamp) {
  const random = prng(505);
  const swing = (down) => 9 * Math.sin(t * 2 + down / 90) * (down / 300);
  const edge = (side, down) => [x + side * wide / 2 + swing(down) + side * 5 * Math.sin(down / 23), y + down];
  const steps = Array.from({ length: 24 }, (_, i) => (i / 23) * long);
  const hem = Array.from({ length: 15 }, (_, i) => [mix(edge(1, long)[0], edge(-1, long)[0], i / 14), y + long + (i % 2 ? 16 : -10) + 8 * Math.sin(i * 3)]);
  part(ctx, [...steps.map((down) => edge(-1, down)).reverse().reverse(), ...hem.slice().reverse(), ...steps.map((down) => edge(1, down)).reverse()], matter('#e4dfe6', '#ffffff', '#6d8fc0', '#ffffff'), lamp, { edge: 0.04, wrap: 0.6 });
  for (let down = 20; down < long - 8; down += 25) {
    const lost = lin(long - 190, long, down); // the further down, the more of the sentence is missing
    let from = -wide / 2 + 14;
    while (from < wide / 2 - 16) {
      const word = 14 + 40 * random();
      const [gone, slips] = [random() < lost * 0.8, lost * 16 * (random() - 0.3)];
      const to = Math.min(from + word, wide / 2 - 14);
      if (gone) form(ctx, oval([x + (from + to) / 2 + swing(down), y + down + slips], (to - from) * 0.3, 7, 0, 18), '#14507e');
      else form(ctx, plank(x + from + swing(down), y + down - 4 + slips, to - from, 8, 4), '#27337c');
      from = to + 9;
    }
  }
}
const OLD = matter('#8f8ca0', '#e6fbff', '#38325e', '#ffffff');
/** The old grey computer: a thick screen on a flat box. x, y = where it stands, w = width in px */
function oldComputer(ctx, x, y, w, lamp, on = 0.4) {
  scaled(ctx, x, y, w / 100, (c) => {
    const near = [((lamp[0] - x) * 100) / w, ((lamp[1] - y) * 100) / w];
    part(c, plank(-50, -22, 100, 22, 3), OLD, near, { edge: 0.04 });
    form(c, plank(12, -15, 30, 3, 1), '#3a3562');
    form(c, plank(-42, -14, 5, 5, 2), P.g2);
    part(c, plank(-18, -28, 36, 8), matter('#6d6a86', '#bfe6f0', '#2a2550'), near);
    part(c, plank(-44, -96, 88, 70, 7), OLD, near, { edge: 0.04 });
    part(c, plank(-36, -89, 72, 54, 8), matter('#23264e', '#58709c', '#0c0e2c'), near, { edge: 0.04 });
    halo(c, 0, -62, 34, '#8fd8a8', 0.35 * on, { grain: 0.2 });
    form(c, plank(-28, -80, 9, 3.4), `rgba(170,232,180,${0.9 * on})`);
    for (let i = 0; i < 3; i++) form(c, plank(38, -52 + i * 6, 3, 3), '#4a4570');
  });
}
/** Everything that jumps out of the pan: start of each sentence and where it stands on the board in the end */
const PLOPS = [['5.08', 420, 0], ['5.09', 960, 0.4], ['5.10', 1456, 0.2]];
const BOARD = 660 + (SHELF - PAN.y + 78) * 3.7; // the board as the camera sees it, close to the pan
/** The popcorn between the braces, [x, y, width]: the next scene grows out of it */
export const GRAIN = [960, BOARD - 84, 217];
const camera = (t, s) => {
  // [middle of the look, size]: the guest and its scarf, then everybody, then the pan behind you
  const [wide, pan] = [q4(lin(s.r('5.06') - 0.75, s.r('5.06') + 0.35, t)), q4(lin(s.r('5.07') - 0.65, s.r('5.07') + 0.55, t))];
  const one = { x: mix(1330, 980, wide), y: mix(650, 560, wide), k: Math.exp(mix(Math.log(1.55), 0, wide)) };
  return { x: mix(one.x, PAN.x, pan), y: mix(one.y, PAN.y - 78, pan), k: Math.exp(mix(Math.log(one.k), Math.log(3.7), pan)), pan };
};
function thread(ctx, t, s) {
  const look = camera(t, s);
  const lamp = [1480, 600];
  const boil = s2(lin(s.r('5.07') - 0.2, s.w('next') - 0.1, t));
  const kick = PLOPS.reduce((most, [row]) => Math.max(most, Math.sin(Math.PI * lin(s.r(row) - 0.42, s.r(row) + 0.12, t))), 0); // the lid flies up for every grain
  scaled(ctx, 960 - look.x * look.k, mix(560, 660, look.pan) - look.y * look.k, look.k, (c) => {
    kitchen(c, t, { rattle: boil, kick, hot: s2(lin(s.r('5.07') - 0.5, s.r('5.07') + 0.1, t)) });
  });
  if (look.pan < 1) {
    ctx.save();
    ctx.translate(0, 900 * look.pan ** 1.5); // the table is nearer to us, so it leaves the picture first
    scaled(ctx, 960 - look.x * look.k, 560 - look.y * look.k, look.k, (c) => front(c, t, s, lamp));
    ctx.restore();
  }
  if (t > s.r('5.07')) plops(ctx, t, s);
}
function front(c, t, s, lamp) {
  const hit = s.r('5.06') + 0.02;
  const push = s2(lin(s.w('changed') - 0.35, s.w('changed') + 0.55, t));
  const serve = s2(lin(s.w('from') - 0.35, s.w('from') + 0.35, t));
  chair(c, SEAT[0] + 12, FLOOR + 14, SEAT[1] + 6, 1, lamp);
  const pleased = at(t, s.w('computer') - 0.05, 0.4, s2);
  const knit = 1 - pleased;
  guest(c, SEAT[0], SEAT[1] - 6, 1.62, { lean: -0.1 - 0.12 * pleased + 0.03 * Math.sin(t * 7) * knit, t, turn: t * 0.5, squash: 0.25 * ring(t - s.w('computer'), 2.4, 4) });
  // you sit behind the table: your hand goes to the top of the computer, wipes it away and comes back with the cup
  const old = 872 - 590 * push + 10 * ring(t - hit, 3, 6);
  const grips = s2(lin(s.w('changed') - 0.8, s.w('changed') - 0.38, t));
  const later = s2(lin(s.w('changed') + 0.14, s.w('from') - 0.4, t));
  const off = s2(lin(s.w('computer') + 0.15, s.w('computer') + 0.7, t));
  const reach = Math.max(grips * (1 - s2(lin(s.w('changed') + 0.45, s.w('changed') + 0.95, t))), serve);
  const gives = [mix(800, 930, serve), BENCH - 58 - 80 * Math.sin(Math.PI * serve)];
  const way = [[774, BENCH - 24], [Math.max(old + 6, 790), BENCH - 318], [gives[0] - 46, gives[1] - 4], [840, BENCH - 24]];
  const wrist = [grips, later, off].reduce((from, share, i) => along(from, way[i + 1], share), way[0]);
  wrist[1] -= 130 * Math.sin(Math.PI * grips); // up behind the computer, then down on its top
  const hand = {
    who: YOUR_HAND, lamp, arm: 0,
    pose: blend(blend(blend('rest', 'hover', grips), 'cup', later), 'rest', off),
    angle: [[0.42, grips], [0, later], [0.12, off]].reduce((from, [to, share]) => mix(from, to, share), 0.12),
  };
  const shoulder = [664 + 62 * reach, 574 + 12 * reach];
  chair(c, 648, FLOOR + 14, 848, -1, lamp);
  personS(c, 640, FLOOR + 8, 830, { ...CAST.you, t, sit: 1, bow: 0.1 + 0.16 * reach, arms: 'none', turn: 1, nod: 0.1, l: 0.05, r: 1, front: 0.5 });
  part(c, plank(516, 822, 276, 46, 8), CHAIR, lamp, { edge: 0.1 });
  const onTop = grips > 0.8;
  if (later <= 0) sleeve(c, shoulder, wrist, lamp); // the computer stands before it
  if (!onTop) handS(c, ...wrist, 0.5, hand);
  // the table, long enough for everybody
  part(c, plank(120, BENCH, 1230, 34, 8), TABLE, lamp, { edge: 0.05 });
  part(c, plank(150, BENCH + 34, 1160, 74), matter('#5f3d48', '#7fcfe2', '#1f1546', '#d8fbff'), lamp, { edge: 0.02 });
  for (const x of [190, 1270]) part(c, capsule([x, BENCH + 60], [x, FLOOR + 40], 20, 14), TABLE, lamp);
  pool(c, old, BENCH + 4, 190, 10, 0.5);
  oldComputer(c, old, BENCH + 2, 330, lamp, 0.5 + 0.4 * lin(-0.35, 0.35, Math.sin(t * 5)));
  // the wool runs off along the table until the computer stops it
  const roll = s2(lin(s.w('thread') - 0.15, hit, t));
  const ball = [mix(1300, 1078, roll) + 34 * at(t, hit, 0.7, xo), BENCH + 2];
  const work = [SEAT[0] - 236, SEAT[1] - 214];
  const long = mix(70, 330, lin(s.a - 0.4, s.r('5.06') + 0.4, t));
  form(c, limb(spline([[ball[0] + 10, ball[1] - 6], [mix(ball[0], work[0], 0.4), BENCH - 8 + 6 * Math.sin(t * 5)], [work[0] - 60, BENCH - 50], work], 24), [3, 3], 50), '#7fdcf0');
  wool(c, ...ball, 46, (ball[0] - 1300) / 46, lamp);
  scarf(c, work[0] + 8, work[1] + 8, 176, long, t, lamp);
  for (const [side, angle] of [[-1, 0.42], [1, -0.42]]) {
    const click = 0.1 * Math.sin(t * 14 + side) * knit;
    const tip = put([[0, 0]], [work[0] + side * 20, work[1] + 4])[0];
    const end = [tip[0] + side * 170 * Math.cos(angle + click), tip[1] - 170 * Math.sin(Math.abs(angle) + click * side)];
    part(c, capsule([tip[0] - side * 60, tip[1] + 24], end, 6, 7), GOLD, lamp);
    part(c, oval(end, 14), GOLD, lamp);
  }
  // the hand and the cup, which was waiting behind the table: both end at its edge
  c.save();
  c.beginPath();
  c.rect(-200, -400, 2400, 400 + BENCH + 4);
  c.clip();
  if (later > 0) {
    cup(c, gives[0] + 52, gives[1] + 61 + 130 * (1 - xo(lin(0, 0.75, later))), 104, { lamp, coffee: 0.86 });
    sleeve(c, shoulder, wrist, lamp);
  }
  if (onTop) handS(c, ...wrist, 0.5, hand);
  c.restore();
  if (off > 0) steam(c, 982, BENCH - 86, 130, t, { strength: 0.6 * off, colour: '#d8fbff' });
}
/** Your hand and your sleeve in the light of the guest */
const YOUR_HAND = palmOf('#b67d57', '#d8f0ea', '#4a2c40', matter('#e0a02c', '#fff6c8', '#6e3a30', '#ffffff'));
function sleeve(ctx, shoulder, wrist, lamp) {
  const bow = elbow(shoulder, wrist, 140, 122, -1);
  part(ctx, limb([shoulder, bow, along(bow, wrist, 0.97)], [40, 33, 21], 50), YOUR_HAND.sleeve, lamp, { edge: 0.07 });
}
const PAPERY = matter('#efe6da', '#ffffff', '#a08cc0', '#ffffff');
const THINGS = [
  function envelope(c, lamp, t, since) {
    const open = 1 - s2(lin(0.1, 0.5, since));
    if (open > 0.02) part(c, [[-100, -62], [0, -62 - 88 * open], [100, -62]], matter('#cfc4d6', '#ffffff', '#8574ac'), lamp);
    part(c, plank(-100, -62, 200, 130, 5), PAPERY, lamp, { edge: 0.03 });
    for (const side of [-1, 1]) form(c, [[side * 100, 68], [side * 6, 2], [side * 12, -4], [side * 100, 58]], '#b5a6cc');
    part(c, [[-100, -62], [100, -62], [0, -62 + 84 * (1 - open)]], matter('#e2d8dc', '#ffffff', '#9484b8', '#ffffff'), lamp, { edge: 0.08 });
    part(c, oval([0, 14], 17), GOLD, lamp);
  },
  function braces(c) {
    type(c, '{', -122, 78, { size: 290, align: 'center', color: P.g1 });
    type(c, '}', 122, 78, { size: 290, align: 'center', color: P.g1 });
  },
  function homework(c, lamp) {
    part(c, plank(-104, -80, 208, 156, 6), matter('#3f8c9c', '#c8f4f4', '#174066', '#ffffff'), lamp, { edge: 0.04 });
    part(c, plank(-94, -74, 188, 144, 3), PAPERY, lamp, { edge: 0.02 });
    for (let y = -44; y < 66; y += 22) form(c, plank(-94, y, 188, 1.6), '#a9c4e0');
    form(c, plank(-66, -74, 2, 144), '#d9a06a');
    type(c, '7 × 8', 12, 30, { size: 78, align: 'center', color: '#27337c' });
    c.save();
    c.translate(82, 34);
    c.rotate(-0.95);
    part(c, plank(-16, -9, 124, 18, 2), GOLD, lamp, { edge: 0.12 });
    part(c, [[-16, -9], [-42, 0], [-16, 9]], matter('#e8c9a0', '#fff2d8', '#9a6a5a'), lamp);
    form(c, [[-33, -3], [-42, 0], [-33, 3]], '#1b1f55');
    part(c, plank(106, -9, 18, 18, 4), matter('#d98a8a', '#ffd8c8', '#7a4060'), lamp);
    c.restore();
  },
];
/** How far each thing reaches below its middle, in its own units */
const DEPTH = [68, 98, 76];
/** Plop, plop, plop: a grain shoots up, bursts high over the board, and what comes out of it drops onto the board and stays there */
function plops(ctx, t, s) {
  PLOPS.forEach(([row, x, turn], i) => {
    const start = s.r(row) - 0.02 + (i === 0 ? 0.05 : 0);
    const u = lin(start - 0.3, start, t);
    if (u <= 0) return;
    const lamp = [960, 1500];
    const [from, top] = [[960 + (i - 1) * 60, 640], 176];
    if (u < 1) {
      kernel(ctx, mix(from[0], x, u), mix(from[1], top, 1 - (1 - u) ** 1.8), 62, { angle: u * 9, lamp, heat: 0.8 });
      return;
    }
    const since = t - start;
    const grown = bk(lin(0, 0.18, since), 2.2);
    const size = [1.72, 1.55, 1.72][i];
    const landed = 0.36;
    const fall = lin(0.12, landed, since) ** 2;
    const thud = ring(since - landed, 3, 7);
    const rest = BOARD - DEPTH[i] * size;
    halo(ctx, x, top + 60, 330, P.g1, 0.6 * (1 - lin(0, 0.5, since)), { grain: 0.3 });
    halo(ctx, x, rest, 300, P.g1, 0.2 * grown, { grain: 0.3 });
    pool(ctx, x, BOARD + 4, 190 * fall, 9 * fall, 0.5);
    const y = mix(top, rest, fall);
    if (i === 1) popped(ctx, x, y + DEPTH[1] * size - BOARD + GRAIN[1], (GRAIN[2] - 2) * grown + 2, { seed: 21, lamp, angle: 0.1 * thud });
    ctx.save();
    ctx.translate(x, y + DEPTH[i] * size);
    ctx.scale(1 + 0.14 * thud, 1 - 0.16 * thud);
    ctx.translate(0, -DEPTH[i] * size);
    scaled(ctx, 0, 0, Math.max(0.03, size * grown), (c) => THINGS[i](c, [0, 700], t, since), 0.16 * (1 - fall) * (i - 1 || 0.6) + 0.12 * thud);
    ctx.restore();
    if (i === 1) return;
    // the popcorn it came out of falls beside it
    const side = i ? -1 : 1;
    const drop = lin(0.04, 0.48, since);
    const px = x + side * 232 * Math.sqrt(drop);
    const py = mix(top + 30, BOARD - 38, drop ** 2) - 120 * Math.sin(Math.PI * drop) - 12 * Math.abs(ring(since - 0.48, 2.6, 8));
    popped(ctx, px, py, 104 * grown + 2, { seed: i * 5, angle: turn + side * 3 * drop, lamp });
  });
}
const outOfGuest = () => ({
  k: 'fn', lead: 0.15, dur: 0.8,
  fn(ctx, u, before, after) { // backwards out of him: what he made up stays inside
    flight(ctx, 1 - u, after, before, { a: [960 + (1500 - 1330) * 1.55, 560 + (650 - 650) * 1.55, 210], b: [960, 540, 620], m: [960, 520, 560], edge: guestEdge, swap: 0.16 });
  },
});
export { pinToRing };
export default (T, onwards) => [
  { id: '5.01', draw: chat, out: intoGuest },
  { id: '5.04', draw: fish, out: outOfGuest },
  { id: '5.05', draw: thread, out: onwards },
];
