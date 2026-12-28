// 6.24 to 6.30: the meal with its tag, the tower of plates, the procession on the hill, your evening in the fridge, the egg of the bet, and the cloth as an axis of time that ends before “Never.”
import { art, clamp, even, form, H, halo, kf, limb, lin, mix, morph, orb, osc, personF, personS, q4, resample, rgba, ring, s2, scaled, sh, spline, STRIDE, type, W } from '../../../../bausatz/index.mjs';
import { between, capsule, card, CAST, CHINA, eveningSlice, GOLD, matter, other, oval, part, plank, put, robotS, ROBOT_STRIDE, SHELL, steam } from './signs.mjs';
import { food } from './hook-food.mjs';
import { NEVER, neverTable } from './hook-never.mjs';
import { armTo, around, dateEgg, INKED, shade, SKY, STEEL, wall, WOODS } from './s6.mjs';
import { carton, fit, wander } from './s4.mjs';
import { flight } from './s6-fly.mjs';
import { paper } from './s7.mjs';

// ── the plate ──
const LAMP24 = [420, -360];
const WHITE = matter('#f6ecd2', '#ffffff', '#c4aecb', '#ffffff');
const YOLK = matter('#efb93a', '#fff0a0', '#a86428', '#fffbe0');
const blot = (x, y, size, angle) => even(put([[-34, 0], [-26, -22], [-4, -26], [18, -30], [32, -12], [30, 10], [14, 24], [-10, 22], [-26, 20]], [x, y], angle, size), 70);
/** The meal of the opening scene, in units of the plate: 100 = its radius */
function meal(c, at) {
  for (const [x, y, a] of [[-44, 22, 0.4], [-30, 44, 1.2], [40, -34, 2.2], [48, 6, 0.8], [6, 54, 1.9]]) part(c, even(put([[-15, 0, 1], [0, -6], [15, 0, 1], [0, 6]], [x, y], a), 30), matter('#4f9a7e', '#d9f2b4', '#1f4a5c', '#f6ffe0'), at, { edge: 0.1 });
  for (const [x, y, size, angle, r] of [[-20, -14, 1.05, 0.2, 12.5], [24, 20, 0.95, 2.4, 11.5]]) {
    part(c, blot(x, y, size, angle), WHITE, at, { edge: 0.06 });
    part(c, oval([x, y - 2], r), YOLK, at, { edge: 0.08 });
  }
  for (const [kind, x, y, w, a] of [['tomato', 30, -36, 27, 0.4], ['tomato', -52, 8, 23, 1.6], ['mushroom', -28, 40, 30, 0.5], ['mushroom', 8, -48, 26, -0.4], ['mushroom', 54, -8, 24, 1.1]]) food(c, kind, x, y, w, { angle: a, lamp: at, shadow: 0.05 });
}
/** The plate with that meal, seen from slightly above. r = its radius in px, flat = its height against its width */
function served(ctx, x, y, r, flat, lamp) {
  const size = r / 100;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size * flat);
  const at = [(lamp[0] - x) / size, (lamp[1] - y) / size / flat];
  form(ctx, oval([6, 26], 98, 92, 0, 60), rgba('#4b4590', 0.4));
  part(ctx, oval([0, 7], 100, 100, 0, 90), { ...CHINA, ground: CHINA.dark }, at, { edge: 0 });
  part(ctx, oval([0, 0], 100, 100, 0, 90), CHINA, at, { edge: 0.02, wrap: 0.36 });
  part(ctx, oval([0, 0], 76, 76, 0, 90), CHINA, [-at[0], -at[1]], { edge: 0.02, wrap: 0.16, dark: 0.4 });
  ctx.scale(0.9, 0.9);
  meal(ctx, at);
  ctx.restore();
}

// ── 6.24: a test, not a product ──
const PLATE24 = [960, 356, 520];
const TAG = [660, 590, 600]; // where the clip closes: x, y, width, 16 : 9
const LEDGE = 520;
function tagged(ctx, t, s) {
  wall(ctx, 'behind the served meal', (x, y) => 0.26 + 0.7 * around(420, 80, 1100, 0.8)(x, y));
  part(ctx, plank(-140, 150, W + 280, LEDGE - 150), WOODS.pale, [500, -300], { edge: 0, wrap: 0.7, dark: 0.35 });
  for (const y of [206, 288, 396]) form(ctx, plank(-140, y, W + 280, 3), rgba('#a5785e', 0.4));
  part(ctx, plank(-140, LEDGE, W + 280, 46, 4), WOODS.pale, [500, -400], { edge: 0.08, s: 900 });
  form(ctx, plank(-140, LEDGE + 46, W + 280, 700), '#9a92d0', sh(400, 560, 1700, 1080, '#e9dbe8', 0.7), sh(0, LEDGE + 46, 0, LEDGE + 110, '#5a5296', 0.45));
  served(ctx, ...PLATE24, 0.3, LAMP24);
  steam(ctx, 900, 250, 210, t, { strength: 0.8, colour: '#ffffff', strands: 3 });
  // the tag hangs on a string from its rim
  const swing = 0.012 * osc(t, 0.5, 0) + 0.03 * ring(t - s.w('test'), 1.4, 2.5) + 0.05 * ring(t - s.w('not') - 0.1, 1.8, 3);
  const top = [960, PLATE24[1] + 150];
  ctx.save();
  ctx.translate(...top);
  ctx.rotate(swing);
  ctx.translate(-top[0], -top[1]);
  const [x, y, w] = TAG;
  const h = (w * 9) / 16;
  form(ctx, limb(spline([top, [944, y - 30], [960, y + 22]], 14), [4, 4]), INKED.ground);
  form(ctx, limb(spline([top, [980, y - 30], [962, y + 22]], 14), [4, 4]), INKED.dark);
  form(ctx, plank(x + 16, y + 20, w, h, 14), rgba('#4b4590', 0.4));
  part(ctx, plank(x, y, w, h, 14), matter('#f3e7d8', '#fffdf4', '#b9a6cf', '#ffffff'), [600, -300], { edge: 0.02, wrap: 0.5 });
  part(ctx, oval([960, y + 26], 20), GOLD, [600, -300], { edge: 0.1 });
  form(ctx, oval([960, y + 26], 10), '#7d74b8');
  const test = lin(s.w('test') - 0.05, s.w('test') + 0.28, t);
  const size = fit(ctx, 'PRODUCT', 420);
  type(ctx, 'PRODUCT', 960, y + h - 44, { size, align: 'center', color: mixInk(lin(s.w('not'), s.w('product'), t)) });
  const strike = s2(lin(s.w('not') - 0.02, s.w('product') + 0.02, t));
  if (strike > 0) form(ctx, limb(spline([[720, y + h - 74], [900, y + h - 88], [1080, y + h - 72], [mix(724, 1204, strike), y + h - 92]].map(([px, py]) => [mix(720, px, strike), py]), 18), [6, 9, 8, 5]), '#a34a1c');
  if (test > 0) {
    const big = fit(ctx, 'TEST', 330);
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, 130 + 400 * test, h);
    ctx.clip();
    type(ctx, 'TEST', 960, y + 178, { size: big, align: 'center', color: '#2b2a68', font: 'italic' });
    ctx.restore();
  }
  ctx.restore();
}
const mixInk = (out) => (out > 0.5 ? '#9a92c0' : '#5a5296');

// ── 6.25: every night, without fail ──
const TOWER = { x: 1190, floor: 1000, w: 330, step: 27 };
const LAMP25 = [420, -300];
const tallOf = (n) => n * TOWER.step;
const NIGHTS = 24; // plates that stand there already
const landings = (s) => [0, 1, 2, 3, 4, 5].map((i) => s.a + 0.55 + i * 0.74);
/** How far the tower leans at height `up`: the higher, the further, and more with every plate */
const leanAt = (up, t, s) => {
  const worry = 0.25 + 0.75 * lin(s.a, s.w('hardest'), t);
  const tip = 1.25 * c2(lin(s.b - 0.62, s.b + 0.35, t));
  return { dx: worry * (up / 700) ** 2 * (64 * Math.sin(t * 2.1) + 16 * Math.sin(t * 5.3)), tip };
};
const c2 = (u) => u * u;
const platePicture = (seed) => art(`plate from the side ${seed}`, 400, 60, (c) => {
  c.translate(200, 30);
  const light = [CHINA, matter('#cdd6f4', '#ffffff', '#7f8cc8', '#ffffff'), matter('#e6cfd8', '#fff8f0', '#a48abf', '#ffffff')][seed];
  part(c, even([[-165, -12, 1], [165, -12, 1], [120, 6], [60, 13, 1], [-60, 13, 1], [-120, 6]], 80, 0.5), light, [-300, -260], { edge: 0.05 });
  form(c, oval([0, -12], 165, 6, 0, 50), light.lit);
}, 1.4);
function onePlate(ctx, x, y, turn, seed) {
  scaled(ctx, x, y, 1, (c) => c.drawImage(platePicture(seed), -200, -43, 400, 60), turn);
}
/** Where the plate number n lies, seen in the picture */
function plateAt(n, t, s) {
  const { dx, tip } = leanAt(tallOf(n), t, s);
  const [px, up] = [dx + 5 * Math.sin(n * 2.7), tallOf(n)];
  return [TOWER.x + 165 + (px - 165) * Math.cos(tip) + up * Math.sin(tip), TOWER.floor - up * Math.cos(tip) + (px - 165) * Math.sin(tip), 0.0012 * dx + 0.02 * Math.sin(n * 1.9) + tip];
}
const MOON = matter('#f6e7bd', '#fffbe6', '#c9a8a8', '#ffffff');
/** Once across the window with every plate, and in the last night it stays */
function moonAt(t, s) {
  const nights = Math.min((t - s.a) / 0.74, 7.5 + 0.1 * lin(s.a + 5.55, s.b, t));
  const turn = ((nights % 1) + 1) % 1;
  return [1490 + 360 * turn, 330 - 130 * Math.sin(Math.PI * turn)];
}
const placedAt = (t, s) => NIGHTS + landings(s).filter((start) => t >= start).length;
function tower(ctx, t, s) {
  wall(ctx, 'the wall behind the tower', (x, y) => 0.2 + 0.72 * around(520, 220, 1050, 0.85)(x, y));
  // the nights pass in the window
  part(ctx, plank(1500, 96, 330, 420, 10), WOODS.white, LAMP25, { edge: 0.03 });
  ctx.save();
  ctx.beginPath();
  ctx.rect(1526, 122, 278, 368);
  ctx.clip();
  form(ctx, plank(1500, 100, 340, 420), '#4d57ac', sh(0, 500, 0, 160, '#a9a2e0', 0.9));
  part(ctx, oval(moonAt(t, s), 40), MOON, [1400, 0], { edge: 0.06 });
  for (const [x, y] of [[1560, 170], [1640, 230], [1748, 160], [1600, 310], [1770, 290]]) form(ctx, oval([x, y], 3.4), '#fff6e2');
  form(ctx, spline([[1500, 450], [1610, 410], [1720, 446], [1840, 400]], 16).concat([[1840, 520], [1500, 520]]), '#37418f');
  ctx.restore();
  form(ctx, plank(1658, 122, 12, 368), '#e6def0');
  form(ctx, plank(-140, 960, W + 280, 260), '#b09bc6', sh(400, 950, 1400, 1100, '#ffe9d0', 0.75));
  // written on the wall
  const every = s2(lin(s.w('every') - 0.12, s.w('every') + 0.16, t));
  const night = s2(lin(s.w('night') - 0.12, s.w('night') + 0.16, t));
  for (const [word, y, on] of [['EVERY', 330, every], ['NIGHT', 540, night]]) if (on > 0) type(ctx, word, 96, y + 24 * (1 - on), { size: fit(ctx, 'EVERY', 520), color: '#2b2a68', a: on });
  // the tower
  shade(ctx, oval([TOWER.x + 60, TOWER.floor + 6], 260, 16), 0.45);
  part(ctx, plank(TOWER.x - 210, TOWER.floor - 4, 420, 20, 6), WOODS.pale, LAMP25, { edge: 0.1 });
  const count = placedAt(t, s);
  const kind = (n) => ((n * 7) % 5 === 0 ? 1 : n % 4 === 1 ? 2 : 0);
  for (let n = 0; n < count; n++) onePlate(ctx, ...plateAt(n, t, s), kind(n));
  // he reaches up on tiptoe with the next one, and the one after that already comes flying
  const list = landings(s);
  const next = list.findIndex((start) => t < start);
  const last = next === 0 ? -1e9 : list.at(next < 0 ? -1 : next - 1); // when the plate before this one landed
  const back = s2(lin(0, 0.2, t - last)); // his hands come down again
  const lift = next < 0 ? 0 : s2(lin(list[next] - 0.52, list[next], t));
  const tall = 706;
  const [rx, ry] = [868, TOWER.floor + 6 - 20 * Math.max(lift, 1 - back)];
  const away = tipAway(t, s);
  shade(ctx, oval([rx + 30, TOWER.floor + 10], 130, 12), 0.45);
  const rest = [rx + 170, TOWER.floor - 414];
  const between2 = (from, to, share) => from.map((n, i) => mix(n, to[i], share));
  const goal = plateAt(count, t, s);
  const held = between2(between2(plateAt(count - 1, t, s).slice(0, 2), rest, back), goal, lift);
  const unit = tall / 1000;
  const seen = ([x, y]) => [(x - 118 - rx) / unit, (y + 12 - ry) / unit];
  const hand = seen(held);
  const free = next < 0 ? back : 0; // all are up there, and now he only holds his hands out
  const flying = list.findIndex((_, i) => i > 0 && t >= list[i - 1] - 0.16 && t < list[i - 1] + 0.2);
  const come = flying < 0 ? 0 : lin(list[flying - 1] - 0.16, list[flying - 1] + 0.2, t);
  const inAir = [mix(-260, rest[0], come), rest[1] + 40 * (1 - come) - 110 * Math.sin(Math.PI * come), -0.35 * (1 - come)];
  if (flying > 0 && come < 0.72) onePlate(ctx, ...inAir, kind(NIGHTS + flying));
  robotS(ctx, rx - 60 * away, ry, tall, {
    who: SHELL.day, lamp: LAMP25, look: 1, nod: -0.25 - 0.2 * Math.max(lift, 1 - back), mind: 0.8, bow: -0.1 * away,
    near: { to: between2(hand, [300, -760 - 40 * Math.sin(t * 17)], free), pose: free > 0.5 ? 'reach' : 'cup' },
    far: { to: between2([hand[0] + 40, hand[1]], [280, -640 + 40 * Math.sin(t * 17)], free), pose: free > 0.5 ? 'reach' : 'cup' },
  });
  if (flying > 0 && come >= 0.72) onePlate(ctx, ...inAir, kind(NIGHTS + flying));
  if (next >= 0 && !(flying === next)) onePlate(ctx, ...held, goal[2] * lift, kind(count));
}
const tipAway = (t, s) => lin(s.b - 0.6, s.b - 0.1, t);
const plateToTower = (next) => ({
  k: 'fn', lead: 0.42, dur: 1.0,
  fn(ctx, u, before, after, t) {
    const [x, y] = plateAt(NIGHTS - 1, t, next.s);
    flight(ctx, u, before, after, { a: PLATE24, b: [x, y - 10, 165], m: [960, 420, 640], edge: (r) => oval([0, 0], r, r * 0.3, 0, 90) });
  },
});

// ── 6.26: one of the last ──
const CREST = spline([[-160, 566], [180, 552], [560, 520], [980, 566], [1420, 668], [1800, 800], [2120, 930]], 200);
const crestAt = (x) => { const i = CREST.findIndex(([px]) => px >= x); const [a, b] = [CREST[Math.max(0, i - 1)], CREST[Math.max(1, i)]]; return mix(a[1], b[1], (x - a[0]) / (b[0] - a[0] || 1)); };
const SUN26 = [250, 300];
const MARCH = [
  { x: 1560, h: 520, load: 'carton' }, { x: 1130, h: 380, load: 'metal' }, { x: 800, h: 280, load: 'parcel' }, { x: 540, h: 214, load: 'broom' }, { x: 214, h: 92, load: 'pan' },
];
const marchAt = (i, t, s) => MARCH[i].x + (t - s.a) * MARCH[i].h * 0.16;
/** The pan of the last one as [x, y, r] */
const panSpot = (t, s) => { const x = marchAt(4, t, s); const { h } = MARCH[4]; return [x + 0.42 * h, crestAt(x) - 0.62 * h, 0.17 * h]; };
const THINGS = {
  carton: (c) => carton(c, 40, 40, 250, { lamp: [-600, -700] }),
  metal: (c) => part(c, [[-90, -190], [120, -230], [130, 150], [-80, 190]], STEEL, [-600, -700], { edge: 0.04 }),
  parcel: (c) => { part(c, plank(-70, -90, 220, 170, 6), matter('#8f86c4', '#f0dce4', '#4b4590', '#fff0d8'), [-600, -700], { edge: 0.04 }); form(c, plank(28, -90, 22, 170), '#e9dfee'); },
  broom: (c) => { part(c, capsule([0, 300], [30, -300], 9), WOODS.pale, [-600, -700]); part(c, [[-54, 300], [50, 306], [70, 420], [-80, 414]], matter('#5fb6c9', '#dff8f4', '#2f5f9a', '#ffffff'), [-600, -700], { edge: 0.05 }); },
  pan: (c) => { part(c, capsule([-10, 10], [90, -10], 10), GOLD, [-600, -700]); part(c, oval([190, -20], 160, 150), GOLD, [-600, -700], { edge: 0.08 }); part(c, oval([190, -20], 118, 110), { ...GOLD, ground: '#c9862e' }, [600, 700], { edge: 0.04 }); },
};
function hill(ctx, t, s) {
  wall(ctx, 'the sky over the hill', (x, y) => 0.1 + 0.55 * clamp(y / 760) + 0.6 * around(...SUN26, 760, 0.8)(x, y), SKY);
  halo(ctx, ...SUN26, 520, '#fff2d0', 0.9);
  form(ctx, oval(SUN26, 92, undefined, 0, 70), '#fffdf0');
  form(ctx, spline([[-140, 640], [300, 600], [900, 660], [1500, 600], [2060, 660]], 60).concat([[2060, 1200], [-140, 1200]]), '#aebbe8', sh(200, 600, 1100, 800, '#fff0d8', 0.8));
  MARCH.forEach(({ h, load }, i) => {
    const x = marchAt(i, t, s);
    const y = crestAt(x) + 0.02 * h;
    const last = i === 4;
    if (last) halo(ctx, ...panSpot(t, s).slice(0, 2), 130, '#ffd884', 0.5 + 0.5 * lin(s.w('last') - 0.2, s.w('last') + 0.1, t));
    robotS(ctx, x, y, h, { who: SHELL.day, lamp: SUN26, ph: x / (ROBOT_STRIDE * h), amp: 0.8, mind: 0.6, near: { to: load === 'broom' ? [150, -520] : [250, -560], pose: 'closed' }, far: { to: load === 'broom' ? [160, -640] : [300, -600], pose: 'cup' } });
    scaled(ctx, x + (load === 'broom' ? 0.17 : 0.31) * h, y - 0.62 * h - 0.01 * h * Math.abs(Math.sin((x / (ROBOT_STRIDE * h)) * 2 * Math.PI)), h / 1000, THINGS[load]);
  });
  const ground = CREST.concat([[2120, 1240], [-160, 1240]]);
  form(ctx, ground, '#8f86c4', sh(300, 480, 900, 980, '#f0d8dc', 0.9), sh(1700, 1240, 900, 700, '#5a5296', 0.7));
  // long shadows run towards us
  MARCH.forEach(({ h }, i) => {
    const x = marchAt(i, t, s);
    const y = crestAt(x) + 0.02 * h;
    form(ctx, [[x - 0.05 * h, y], [x + 0.09 * h, y + 3], [x + 0.62 * h, y + 0.62 * h], [x + 0.36 * h, y + 0.66 * h]], null, sh(x, y, x + 0.4 * h, y + 0.6 * h, '#4b4590', 0.6));
  });
  for (let i = 0; i < 16; i++) { // tufts of grass, near ones large
    const x = 90 + i * 122;
    const y = crestAt(x) + 110 + 210 * ((i * 0.618) % 1);
    for (const lean of [-0.5, -0.1, 0.35]) form(ctx, limb(spline([[x, y], [x + 16 * lean, y - 20], [x + 44 * lean + 3 * osc(t, 0.8, i), y - 40]], 8), [4, 3, 0.8]), rgba('#5a5296', 0.75));
  }
}
/** While the tower tips, the moon in the window comes near and is the low sun over the hill */
const towerToHill = {
  k: 'fn', lead: 0.36, dur: 1.0,
  fn(ctx, u, before, after, t, s) {
    flight(ctx, u, before, after, {
      a: [...moonAt(t, s), 40], b: [...SUN26, 92], m: [860, 470, 330],
      carrier(c, [x, y, r], v) {
        const there = clamp((v - 0.2) / 0.12) * (1 - lin(0.66, 0.9, v));
        if (there <= 0) return;
        c.save();
        c.globalAlpha *= there;
        part(c, oval([x, y], r * 1.01), between(MOON, matter('#fffdf0', '#ffffff', '#ffe9c4', '#ffffff'), lin(0.3, 0.7, v)), [x - r, y - 2 * r], { edge: 0.05 });
        c.restore();
      },
    });
  },
};

// ── 6.27: it has to wait ──
const SHELF = 806;
const SLICE = { x: 960, y: 858, r: 470, angle: -0.68, flat: 0.62 }; // its middle on the shelf, its length, how flat it lies
const HELD27 = [980, 760];
const COLD = matter('#cfdcf6', '#ffffff', '#8f9fd6', '#ffffff');
function fridge(ctx, t, s) {
  const laid = s.w('back') + 0.12;
  const shut = q4(lin(laid + 0.35, laid + 1.12, t));
  const dark = s2(lin(laid + 1.02, laid + 1.24, t));
  const lamp = [960, -200];
  wall(ctx, 'your kitchen from the fridge', (x, y) => 0.34 + 0.62 * around(1300, 260, 900, 0.8)(x, y));
  // your kitchen behind you
  part(ctx, plank(1190, 120, 330, 300, 8), WOODS.white, [1300, -400], { edge: 0.04 });
  form(ctx, plank(1212, 142, 286, 256), '#a9a2e0', sh(0, 400, 0, 180, '#ffd9b8', 0.95));
  form(ctx, plank(1350, 142, 10, 256), '#e6def0');
  part(ctx, plank(240, 300, 420, 20, 4), WOODS.pale, [1300, -400], { edge: 0.1 });
  // you put it in
  const put0 = s2(lin(s.a - 0.35, laid, t));
  const leave = s2(lin(laid + 0.05, laid + 0.5, t));
  const y0 = 1430;
  const you = [980 + 40 * leave, y0, 1250];
  personF(ctx, ...you, { ...CAST.you, t, arms: 'none', nod: -0.5 + 0.3 * leave, l: 0.3, r: 1 });
  const at0 = [mix(HELD27[0], SLICE.x, put0), mix(HELD27[1], SLICE.y, put0)];
  const size = mix(0.8, 1, put0);
  // the inside of the fridge
  const wallOf = (points, ground) => part(ctx, points, { ...COLD, ground }, lamp, { edge: 0.01, wrap: 0.4 });
  wallOf([[-20, -20], [330, 70], [330, 940], [-20, H + 20]], '#b9c8ee');
  wallOf([[W + 20, -20], [1590, 70], [1590, 940], [W + 20, H + 20]], '#c9d6f6');
  wallOf([[-20, -20], [W + 20, -20], [1590, 70], [330, 70]], '#e4ecff');
  form(ctx, plank(700, 14, 520, 34, 14), '#ffffff', orb(960, 30, 300, '#ffffff', 1));
  halo(ctx, 960, 40, 620, '#ffffff', 0.75 * (1 - dark));
  // the glass shelf we stand on
  form(ctx, [[330, SHELF], [1590, SHELF], [W + 20, H + 20], [-20, H + 20]], rgba('#dfe9ff', 0.94), sh(960, 1080, 960, SHELF, '#ffffff', 0.7));
  part(ctx, plank(330, SHELF - 10, 1260, 18, 4), STEEL, lamp, { edge: 0.12 });
  // what else is in here
  jar(ctx, 236, 1010, 190, matter('#7fa86a', '#eaf6c4', '#3a6a6a', '#ffffff'), lamp);
  jar(ctx, 1700, 1022, 210, matter('#c98a54', '#ffe2b4', '#7a4a5a', '#fff6dc'), lamp);
  // your evening, wrapped up
  const slice = () => {
    shade(ctx, oval([at0[0] + 10, at0[1] + 40], 280, 165), 0.4 * put0, '#4a5aa4');
    scaled(ctx, ...at0, size, (c) => {
      c.scale(1, mix(0.8, SLICE.flat, put0));
      wrapped(c, t);
    });
  };
  const hands = () => {
    for (const side of [-1, 1]) {
      const wide = mix(276 * size, 330, lin(0, 0.4, leave));
      armTo(ctx, you, CAST.you, [at0[0] + side * mix(wide, 210, lin(0.4, 1, leave)), at0[1] + mix(-8, -90, lin(0.3, 1, leave))], { lamp, from: [side * 104, -752], bend: side, pose: leave > 0.4 ? 'rest' : 'cup', flip: side > 0, turn: side * 0.9 });
    }
  };
  if (leave > 0.45) hands();
  // the door swings shut behind it. In its tray stands an egg that we know
  if (shut > 0) door(ctx, shut, lamp);
  slice();
  if (leave <= 0.45) hands();
  if (dark > 0) {
    form(ctx, plank(-20, -20, W + 40, H + 40), rgba('#20266e', 0.5 * dark), orb(1180, 440, 760, '#8f9cf0', 0.3 * dark));
  }
}
/** The golden slice in cling film, round 0, 0 */
function wrapped(c, t) {
  eveningSlice(c, SLICE.r * 0.56, 0, SLICE.r, { angle: SLICE.angle, thick: 9, lamp: [200, -900] });
  const film = even([[-270, 20], [-262, -120], [-196, -286], [-60, -262], [120, -130], [316, 6], [330, 70], [190, 168], [-30, 296], [-186, 330], [-250, 180]], 90);
  form(c, film, 'rgba(226,238,255,.24)', sh(-250, -250, 60, 100, '#ffffff', 0.4));
  c.save();
  c.globalAlpha *= 0.85;
  for (const line of [[[-236, -60], [-150, -90], [-60, -210]], [[-196, -230], [-120, -150], [-20, -160]], [[60, -140], [130, -60], [290, 20]], [[-130, 280], [0, 150], [150, 150]], [[-240, 130], [-160, 130], [-140, 280]], [[300, 14], [250, 50], [260, 100]]]) form(c, limb(spline(line, 10), [0.8, 3.6, 0.8]), '#ffffff');
  form(c, limb(spline([[-226, -130], [-180, -236 + 2 * osc(t, 1, 1)], [-70, -236]], 12), [1, 8, 1]), 'rgba(255,255,255,.85)');
  c.restore();
}
function jar(ctx, x, y, w, light, lamp) {
  shade(ctx, oval([x, y], w * 0.62, 14), 0.35, '#4a5aa4');
  part(ctx, plank(x - w / 2, y - w * 1.25, w, w * 1.25, w * 0.14), light, lamp, { edge: 0.05 });
  part(ctx, plank(x - w * 0.46, y - w * 1.46, w * 0.92, w * 0.24, 8), STEEL, lamp, { edge: 0.08 });
  part(ctx, plank(x - w * 0.36, y - w * 0.9, w * 0.72, w * 0.5, 4), CHINA, lamp, { edge: 0.05 });
}
const DOOR_EGG = [1236, 470, 150]; // x, y, width of the egg when the door is shut
function door(ctx, shut, lamp) {
  const hinge = 1590;
  const at = (x) => hinge - (hinge - x) * shut; // it comes from the right, its free edge moves to the left
  const grow = (x) => 1 + 0.32 * Math.sin(Math.PI * shut) * ((hinge - x) / 1260);
  const quad = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => [at(x), 505 + (y - 505) * grow(x)]);
  part(ctx, quad(330, 70, 1590, SHELF - 10), { ...COLD, ground: '#d4e0f8' }, lamp, { edge: 0.01, wrap: 0.5 });
  for (const y of [330, 560]) {
    form(ctx, quad(420, y, 1500, y + 26), '#aebfe8');
    form(ctx, quad(420, y - 40, 1500, y - 30), 'rgba(255,255,255,.7)');
  }
  // bottles in the lower tray, eggs in the upper one
  for (const [x, w, h, light] of [[500, 96, 250, matter('#6d86d8', '#dfe8ff', '#2f3f94', '#ffffff')], [640, 80, 200, matter('#c98a54', '#ffe2b4', '#7a4a5a', '#fff6dc')], [770, 110, 170, matter('#5fb6c9', '#dff8f4', '#2f5f9a', '#ffffff')]]) part(ctx, quad(x - w / 2, 560 - h, x + w / 2, 560), light, lamp, { edge: 0.05 });
  for (const x of [560, 700, 840, 980]) scaled(ctx, at(x), 505 + (292 - 505) * grow(x), 1, (c) => { c.scale(Math.max(0.05, shut), 1); part(c, put(oval([0, 0], 44, 54), [0, 0]), CHINA, [lamp[0] - x, lamp[1] - 290], { edge: 0.05 }); });
  const [ex, ey, ew] = DOOR_EGG;
  scaled(ctx, at(ex), 505 + (ey - 505) * grow(ex), 1, (c) => { c.scale(Math.max(0.05, shut), 1); dateEgg(c, 0, 0, ew, { lamp: [lamp[0] - ex, lamp[1] - ey] }); });
  form(ctx, quad(1120, 540, 1356, 566), '#aebfe8', sh(0, 540, 0, 566, '#ffffff', 0.4));
}
const panToSlice = {
  k: 'fn', lead: 0.36, dur: 1.0,
  fn(ctx, u, before, after, t, s) {
    const goal = [...HELD27, 215];
    flight(ctx, u, before, after, {
      a: panSpot(t, s), b: goal, m: [960, 540, 330],
      carrier(c, [x, y, r], v) {
        const there = clamp(v / 0.1) * (1 - lin(0.56, 0.78, v));
        if (there <= 0) return;
        c.save();
        c.globalAlpha *= there;
        const share = s2(lin(0.16, 0.5, v));
        const round = resample(oval([0, 0], 1, 1, 0, 90), 90);
        const wedge = resample([[1.05, 0.3], [-0.9, -0.62], [-1.05, 0.1], [-0.8, 0.62], [-0.2, 0.75]], 90);
        part(c, morph(round, wedge, share).map(([px, py]) => [x + r * px, y + r * py]), GOLD, [x - 300, y - 700], { edge: 0.06 });
        c.restore();
      },
    });
  },
};

// ── 6.28: he may well win ──
const EGG28 = [566, 386, 396];
const SEAT = 28 / 76; // how far under the middle of the egg its cup begins, in widths of the egg
const TABLE28 = 846;
const LAMP28 = [260, -260];
function eggcup(ctx, x, y, w, lamp) {
  // y = where the egg sits in it
  const size = w / 76;
  const light = matter('#7f9fd0', '#eef4ff', '#3f56a4', '#ffffff');
  part(ctx, [[-34, -2, 1], [-30, 18], [-14, 36], [-7, 46], [-9, 54], [-26, 60, 1], [26, 60, 1], [9, 54], [7, 46], [14, 36], [30, 18], [34, -2, 1]].reduce((all, p) => [...all, [x + p[0] * size, y + p[1] * size, p[2]]], []), light, lamp, { edge: 0.05 });
  part(ctx, oval([x, y - 2 * size], 34.5 * size, 5.5 * size, 0, 50), light, lamp, { edge: 0.05 });
}
function win(ctx, t, s) {
  const lay = s2(lin(s.w('win') - 0.3, s.w('bet') + 0.06, t));
  const zoom = mix(1, 1.045, s2(lin(s.a, s.b, t)));
  scaled(ctx, 600 * (1 - zoom), 560 * (1 - zoom), zoom, (c) => {
    wall(c, 'his breakfast', (x, y) => 0.2 + 0.76 * around(260, 160, 1100, 0.85)(x, y));
    part(c, plank(700, 90, 330, 420, 10), WOODS.white, LAMP28, { edge: 0.03 });
    form(c, plank(724, 114, 282, 370), '#a9c0f4', sh(0, 480, 0, 170, '#fff0d6', 0.95));
    for (const line of [plank(858, 114, 12, 370), plank(724, 292, 282, 12)]) form(c, line, '#e6def0');
    // he
    const he = [1500, 1330, 1130];
    const spoon = [mix(1010, 1086, lay), mix(560, TABLE28 - 14, lay)];
    const hang = mix(-0.62, -0.02, lay) + 0.03 * Math.sin(t * 2.4) * (1 - lay);
    part(c, plank(1700, 380, 40, 760, 14), WOODS.oak, LAMP28, { edge: 0.06 });
    personS(c, ...he, { ...CAST.brooks, t, flip: true, arms: 'none', nod: mix(-0.1, 0.16, lay), l: 0.2, r: 1, front: 0.4, bow: 0.05 });
    // the table
    part(c, plank(-140, TABLE28, W + 280, 44, 5), WOODS.pale, [300, -400], { edge: 0.07, s: 900 });
    form(c, plank(-140, TABLE28 + 44, W + 280, 400), '#8f86c4', sh(300, 900, 1500, 1100, '#efdbe2', 0.7));
    // the egg stands there whole
    shade(c, oval([EGG28[0] + 120, TABLE28 + 3], 260, 16), 0.42);
    dateEgg(c, ...EGG28, { lamp: LAMP28 });
    eggcup(c, EGG28[0], EGG28[1] + SEAT * EGG28[2], EGG28[2], LAMP28);
    // the spoon he does not need today
    if (lay > 0.6) shade(c, oval([spoon[0] - 40, TABLE28], 170, 7), 0.35 * lin(0.6, 1, lay));
    scaled(c, ...spoon, 1, (q) => {
      part(q, limb(spline([[-70, 0], [40, 3], [180, -4]], 20), [7, 5, 9]), STEEL, [-500, -700], { edge: 0.1 });
      part(q, oval([-116, -1], 56, 32 - 14 * lay), STEEL, [-500, -700], { edge: 0.08 });
      part(q, oval([-116, 1], 42, 21 - 12 * lay), { ...STEEL, ground: STEEL.dark }, [500, 700], { edge: 0.05 });
    }, hang);
    const grip = put([[150, -4]], spoon, hang)[0];
    const free = s2(lin(s.w('bet') + 0.1, s.w('bet') + 0.45, t));
    armTo(c, he, CAST.brooks, [mix(grip[0] + 20, 1268, free), mix(grip[1] - 6, TABLE28 - 24, free)], { flipped: true, lamp: LAMP28, bend: -1, pose: free > 0.5 ? 'flat' : 'pinch', flip: true, turn: 0.95 * free });
  });
}
const eggToEgg = {
  k: 'fn', lead: 0.42, dur: 1.0,
  fn(ctx, u, before, after) {
    flight(ctx, u, before, after, { a: [DOOR_EGG[0], DOOR_EGG[1], DOOR_EGG[2] * 0.62], b: [EGG28[0], EGG28[1], EGG28[2] * 0.62], m: [820, 480, 330], edge: (r) => oval([0, 0], r * 0.82, r, 0, 90) });
  },
};

// ── 6.29 and 6.30: sooner, later, never ──
const FAR = 430; // the far edge of the table
const CLOTH_END = 2300;
const NEVER_SIZE = 0.56;
const TABLE_END = 3395;
const LAMP29 = [500, -300];
const AXIS = 628;
const EGG29 = [250, 464, 146];
const cardAt29 = (t, s) => kf(t, [
  [s.a - 0.4, 900], [s.w('notice') + 0.1, 900, s2], [s.w('disagreement') - 0.1, 1210, s2], [s.w('about') - 0.1, 760, s2], [s.r('6.30') + 0.1, 1060, s2], [s.w('isn\'t') + 0.25, 2085, s2], [s.b, 2085],
]);
const lookAt29 = (t, s) => 1600 * s2(lin(s.r('6.30') - 0.1, s.w('saying') + 0.35, t));
const letGo = (t, s) => s2(lin(s.w('saying') - 0.05, s.w('never') + 0.12, t));
function axis(ctx, t, s) {
  const cam = lookAt29(t, s);
  wall(ctx, 'behind the axis', (x, y) => 0.26 + 0.7 * around(560, 90, 1200, 0.7)(x, y));
  ctx.save();
  ctx.translate(-cam, 0);
  // pictures on the wall pass more slowly
  for (const [x, w, h] of [[300, 210, 160], [980, 170, 220], [1640, 260, 170], [2250, 180, 210], [2860, 240, 160]]) {
    const px = x + cam * 0.3;
    if (px - cam > -320 && px - cam < W && px + w < TABLE_END) scaled(ctx, px, 70, 1, (c) => { part(c, plank(0, 0, w, h, 5), WOODS.white, [300, -400], { edge: 0.05 }); form(c, plank(16, 16, w - 32, h - 32), '#b7bfe8', sh(0, h, 0, 20, '#fff0d8', 0.9)); });
  }
  const x = cardAt29(t, s);
  const free = letGo(t, s);
  const push = Math.sin(t * 9) * 2;
  // both stand behind the table and push the same card
  const speed = (cardAt29(t + 0.05, s) - cardAt29(t - 0.05, s)) / 0.1;
  const amp = clamp(Math.abs(speed) / 500);
  const people = [[CAST.brooks, x - 310 - 10 * free, false], [other(4), x + 310 + 10 * free, true]];
  for (const [who, px, flip] of people) {
    personS(ctx, px, 900, 800, { ...who, t, flip, arms: 'none', ph: (flip ? -px : px) / (STRIDE * 800), amp, bow: 0.14 * (1 - free), nod: 0.1 * free, l: flip ? 0.2 : 1, r: flip ? 1 : 0.3 });
  }
  if (cam < CLOTH_END) cloth29(ctx, cam);
  // the end of the table, and what lies on it
  if (cam + W > CLOTH_END) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(CLOTH_END, FAR - 4, TABLE_END - CLOTH_END, H);
    ctx.clip();
    scaled(ctx, CLOTH_END, FAR - NEVER.edge * NEVER_SIZE, NEVER_SIZE, (c) => neverTable(c, { light: 'day', lamp: [500, -300] }));
    const board = FAR + (H + 116 - NEVER.edge) * NEVER_SIZE; // one more board towards us
    form(ctx, plank(CLOTH_END, board, 1200, 400), '#b2a8da', sh(CLOTH_END + 700, 0, TABLE_END, 0, '#9d93cf', 0.9), sh(CLOTH_END + 300, 0, CLOTH_END, 0, '#9d93cf', 0.7));
    form(ctx, plank(CLOTH_END, board, 1200, 4), rgba('#8f84c0', 0.6));
    form(ctx, plank(CLOTH_END, FAR, 40, H), null, sh(CLOTH_END, 0, CLOTH_END + 40, 0, '#5a5296', 0.45));
    ctx.restore();
    ctx.save();
    ctx.translate(TABLE_END, 0);
    ctx.beginPath();
    ctx.rect(0, -10, W, H + 20);
    ctx.clip();
    paper(ctx);
    form(ctx, plank(0, -10, 70, H + 20), null, sh(0, 0, 70, 0, '#8f86c4', 0.5));
    ctx.restore();
    part(ctx, plank(TABLE_END - 12, FAR - 4, 16, H, 2), WOODS.pale, LAMP29, { edge: 0.1 });
  }
  // the egg waits on the cloth
  if (cam < 500) {
    const [ex, ey, ew] = EGG29;
    shade(ctx, oval([ex + 26, ey + ew * 1.16], 60, 8), 0.4);
    dateEgg(ctx, ex, ey, ew, { lamp: LAMP29 });
    eggcup(ctx, ex, ey + SEAT * ew, ew, LAMP29);
  }
  // the card and the four hands on it
  const y = AXIS + 34;
  shade(ctx, [[x - 180, y], [x + 180, y], [x + 250, y + 40], [x - 90, y + 40]], 0.4);
  card(ctx, x + push * (1 - free), y, 372, { lamp: LAMP29, turn: 0, tall: 0.5, text: (c) => type(c, 'HOME ROBOT', 0, 7, { size: 17.2, align: 'center', color: '#2b2a68' }) });
  for (const [who, px, flip] of people) {
    const side = flip ? 1 : -1;
    armTo(ctx, [px, 900, 800], who, [x + side * mix(206, 190, free) + push * (1 - free), mix(y - 74, y - 290, free)], { flipped: flip, flip, lamp: LAMP29, bend: flip ? -1 : 1, pose: free > 0.5 ? 'reach' : 'flat', turn: side * 0.9 * free });
  }
  ctx.restore();
}
const CLOTH29 = matter('#efe5ea', '#fffdf4', '#b9aedd', '#ffffff');
function cloth29(ctx, cam) {
  const [from, to] = [Math.max(-60, cam - 40), Math.min(CLOTH_END, cam + W + 40)];
  form(ctx, plank(from, FAR, to - from, H), CLOTH29.ground, sh(400, 380, 1700, 1100, CLOTH29.lit, 0.85), sh(CLOTH_END + 200, 0, 1500, 0, CLOTH29.dark, 0.5));
  form(ctx, plank(from, FAR - 3, to - from, 7), '#ffffff');
  for (const x of [330, 1010, 1690, 2180]) form(ctx, [[x, FAR + 4], [x + 5, FAR + 4], [x - 120, H + 20], [x - 134, H + 20]], rgba('#b9aedd', 0.45));
  // time runs along it
  form(ctx, plank(90, AXIS - 3, CLOTH_END - 150, 6, 3), '#5a5296');
  for (let i = 0; i <= 22; i++) form(ctx, plank(90 + i * 97.7, AXIS - (i % 5 === 0 ? 24 : 13), 5, i % 5 === 0 ? 48 : 26, 2), '#5a5296');
  for (const [word, x] of [['SOONER', 120], ['LATER', 1128]]) {
    ctx.save();
    ctx.translate(x, 866);
    ctx.scale(1, 0.8);
    for (let i = 9; i > 0; i -= 3) type(ctx, word, 0, i, { size: 216, color: '#b3a6d6' });
    type(ctx, word, 0, 0, { size: 216, color: '#3d3a86' });
    ctx.restore();
  }
}
const eggToCloth = {
  k: 'fn', lead: 0.45, dur: 1.0,
  fn(ctx, u, before, after) {
    const zoom = 1.045;
    flight(ctx, u, before, after, { a: [600 + (EGG28[0] - 600) * zoom, 560 + (EGG28[1] - 560) * zoom, EGG28[2] * 0.62 * zoom], b: [EGG29[0], EGG29[1], EGG29[2] * 0.62], m: [760, 480, 262], edge: (r) => oval([0, 0], r * 0.82, r, 0, 90) });
  },
};
/** Behind the edge is no void but paper: the look simply goes on to the right */
const intoPaper = {
  k: 'fn', lead: 0.5, dur: 1.1,
  fn(ctx, u, before, after) {
    const v = q4(u);
    wander(ctx, v, before, (c) => { // its paper overhangs, and must not lie on the old picture
      c.beginPath();
      c.rect(0, -20, W + 20, H + 40);
      c.clip();
      after(c);
    }, [W, 0]);
  },
};

export default (T, screen = TAG) => [
  { id: '6.24', screen, draw: tagged, out: plateToTower },
  { id: '6.25', draw: tower, out: towerToHill },
  { id: '6.26', draw: hill, out: panToSlice },
  { id: '6.27', draw: fridge, out: eggToEgg },
  { id: '6.28', draw: win, out: eggToCloth },
  { id: '6.29', draw: axis, out: intoPaper },
];
