// 1.10 · We are in the lumber room when the draught of the new machine blows the door open. On a nail hangs a kite that never flew, HIS OLD IDEA. The machine takes its string, and it flies.
import {
  art, blob, circlePts, clamp, form, H, halo, limb, lin, memo, mix, orb, P, personF, plate, prng, rgba, sh, type, W, withUnit,
} from '../../../../bausatz/index.mjs';
import { turbine } from './machine.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { discs, discTurn, friday, fridayPlan } from './s1_friday.mjs';
import { step } from './s1_teile.mjs';

export const kitePlan = (s) => {
  const w = (phrase, nth = 0) => s.T.G(phrase, nth, s.r('1.10') - 0.1);
  return { from: s.r('1.10'), side: w('side it'), picked: w('picked up'), idea: w("idea he'd"), given: w('given up'), made: w('made it'), work: w('work', 0), over: s.r('1.11') };
};

// ── the room: the open door on the right, behind it the machine ──
export const DOOR = { x: 1150, y: 96, w: 520, h: 872 }; // the opening
export const HUB = { x: 1384, y: 470, r: 214 }; // the machine behind it
const NAIL = { x: 560, y: 214 };
const LONG = 330; // half the length of the kite in px

const dark = () => memo('lumber room', () => plate(W + 80, H + 80, (x, y) => {
  const beam = Math.exp(-(((x - 640) / 560) ** 2) - ((y - 460) / 420) ** 2);
  return 0.06 + 0.8 * beam;
}, [[0, '#0a0930'], [0.3, '#141552'], [0.65, '#22408a'], [1, '#3f86b4']], { grain: 0.34, seed: 110 }));

/** Old things in front, black against the light: a shelf with boxes, a globe, rolled maps, a broom. Blown up a little, so that we are in the middle of them */
const things = () => art('lumber things', 760, 1160, (c) => {
  const ink = '#070726';
  const rim = (x0, x1, y = 0) => sh(x0, y, x1, y, '#4fb9d6', 0.75);
  c.translate(0, 40);
  form(c, (q) => q.rect(-10, -60, 74, 1240), ink, rim(72, 46));
  for (const y of [330, 700]) form(c, (q) => q.rect(-10, y, 380, 26), ink, sh(0, y - 4, 0, y + 12, '#3f8fb8', 0.7), rim(376, 340));
  // boxes with cut-out grips
  for (const [x, y, w, h] of [[70, 196, 190, 134], [90, 96, 150, 98], [60, 556, 230, 144]]) {
    form(c, (q) => { q.rect(x, y, w, h); q.roundRect(x + w * 0.36, y + h * 0.26, w * 0.28, 17, 8); }, '#0c0b34', rim(x + w + 3, x + w - 30), sh(0, y - 3, 0, y + 16, '#3f8fb8', 0.6));
    form(c, (q) => q.rect(x, y + h * 0.13, w, 5), rgba('#4fb9d6', 0.25));
  }
  // the globe
  form(c, limb([[226, 1010], [226, 1120]], [7, 9]), ink, rim(236, 224));
  form(c, limb([[150, 1130], [300, 1130]], [12, 12]), ink, sh(0, 1116, 0, 1128, '#3f8fb8', 0.7));
  c.lineWidth = 12;
  c.strokeStyle = ink;
  c.beginPath();
  c.arc(226, 900, 118, -1.2, 1.75);
  c.stroke();
  form(c, circlePts(226, 900, 102, 80), '#0d0f3e', sh(330, 850, 250, 890, '#5fc6dd', 0.9), sh(150, 990, 260, 860, '#050520', 0.6));
  form(c, (q) => blob(q, [[230, 826], [282, 840], [296, 880], [262, 896], [252, 930], [222, 900], [206, 862]]), rgba('#5fc6dd', 0.35));
  form(c, (q) => blob(q, [[254, 944], [286, 936], [290, 964], [262, 982]]), rgba('#5fc6dd', 0.3));
  // rolled maps and a ski leaning at the shelf
  for (const [x, a, wide] of [[392, -0.1, 17], [430, 0.02, 14], [352, -0.17, 15]]) {
    const top = [x + 700 * Math.sin(a), 470];
    form(c, limb([[x, 1180], top], [wide, wide]), ink, rim(x + 60, x + 4));
    form(c, (q) => q.ellipse(top[0], top[1] - wide * 0.2, wide, wide * 0.4, 0, 0, 7), '#2b6fa0');
  }
}, 1);

/** The leaf of the door: hinge at the right edge of the opening. open 0 = shut, 1 = it stands far into the room */
function leaf(ctx, open) {
  const a = open * 1.92;
  const { x, y, w, h } = DOOR;
  const right = x + w;
  const F = 1500;
  const deep = Math.sin(a) * w;
  const k = F / Math.max(260, F - deep);
  const edge = right - Math.cos(a) * w;
  const [cx, cy] = [900, 520];
  const near = [cx + (edge - cx) * k, cy + (y - cy) * k, cy + (y + h - cy) * k];
  form(ctx, [[right, y], [near[0], near[1]], [near[0], near[2]], [right, y + h]], '#0b0a30', sh(near[0], 0, mix(near[0], right, 0.25), 0, '#3f8fb8', 0.75 * lin(0.05, 0.4, open)), sh(right, 0, mix(right, near[0], 0.5), 0, '#050520', 0.7));
  for (const [u0, u1] of [[0.1, 0.46], [0.54, 0.9]]) { // two panels
    const p = (u, v) => [mix(right, near[0], u), mix(mix(y, near[1], u), mix(y + h, near[2], u), v)];
    form(ctx, [p(0.16, u0), p(0.84, u0), p(0.84, u1), p(0.16, u1)], '#10104a', sh(...p(0.84, 0.5), ...p(0.4, 0.5), '#2f6f9e', 0.6 * lin(0.05, 0.4, open)));
  }
}

/** Behind the door: the machine in its own light, and he, who looks up */
function beyond(ctx, t, p, turn, { man = 1 } = {}) {
  const { x, y, w, h } = DOOR;
  form(ctx, (c) => c.rect(x - 400, y - 400, w + 800, h + 800), '#17266e', orb(HUB.x, HUB.y, 620, '#55bcd6', 0.85), sh(0, y + h + 60, 0, 700, '#0f1450', 0.8));
  form(ctx, (c) => c.rect(x - 400, 830, w + 800, 700), '#122062', sh(0, 1000, 0, 826, '#4fb0d2', 0.8));
  halo(ctx, HUB.x, HUB.y, 2.3 * HUB.r, P.c1, 0.8, { grain: 0.4 });
  form(ctx, (c) => blob(c, [[HUB.x - 160, 856, 1], [HUB.x - 132, 690, 1], [HUB.x - 70, 660], [HUB.x + 70, 660], [HUB.x + 132, 690, 1], [HUB.x + 160, 856, 1]]), '#123f63', sh(HUB.x, 850, HUB.x, 740, '#081d3c', 0.9));
  turbine(ctx, HUB.x, HUB.y, HUB.r, { turn, blur: 0.5, lit: 1, glow: 1 });
  if (man > 0) {
    const looks = smooth(p.picked + 0.1, p.idea + 0.5, t);
    const comes = smooth(p.side + 0.5, p.side + 1.5, t);
    const mx = mix(DOOR.x + DOOR.w + 110, DOOR.x + DOOR.w - 92, comes);
    const h1 = 585;
    // his shadow falls towards us
    form(ctx, [[mx - 44, 905], [mx + 40, 905], [mx + 330, 1200], [mx + 90, 1200]], rgba('#0a0c38', 0.6));
    personF(ctx, mx, 912, h1, { t, ph: -comes * 0.6, amp: 0.7 * Math.sin(Math.PI * comes), turn: -0.7, nod: 0.6 * looks, lean: -0.2 * looks, look: { ...CAST.brown, coat: ['#2c1646', '#9fe6f2', '#120a30'], skin: ['#8a5a70', '#bff4ff', '#3a244e'], legs: ['#141238', '#6fc4dc', '#0a0a26'], hair: '#0c0a26' }, l: 1, r: 0.25, shade: 0.7, arms: 'down' });
  }
}

/** The kite: middle of its cross at (0, 0), nose up, 2 × long high. alive 0..1: dusty and dull → its colours shine · belly −1..1 how the cloth is filled */
function kite(c, long, alive, belly, t) {
  const [top, side, low] = [long * 0.62, long * 0.62, long * 1.18];
  const bow = 0.05 * long * belly;
  const quarters = [
    [[0, -top], [-side, 0], [0, 0], '#ffc861', '#b98a86'], [[0, -top], [side, 0], [0, 0], '#f6a03a', '#a07a80'],
    [[-side, 0], [0, low], [0, 0], '#f08a3c', '#93707e'], [[side, 0], [0, low], [0, 0], '#ffdf98', '#c3a2a0'],
  ];
  quarters.forEach(([a, b, o, gold, dusty], i) => {
    const colour = step(dusty, gold, alive);
    const out = i % 2 ? 1 : -1;
    form(c, (q) => {
      q.moveTo(...a);
      q.quadraticCurveTo((a[0] + b[0]) / 2 + out * bow, (a[1] + b[1]) / 2 + (i < 2 ? -bow : bow) * 0.6, b[0], b[1]);
      q.quadraticCurveTo((b[0] + o[0]) / 2, (b[1] + o[1]) / 2 + bow, o[0], o[1]);
      q.closePath();
    }, colour, sh((a[0] + b[0]) / 2 * 1.2, (a[1] + b[1]) / 2 * 1.2, 0, 0, step('#6a4a6e', i < 2 ? '#fff0c0' : '#c25a2a', alive), 0.55), sh(side, -20, -side * 0.2, 60, step('#8fb4cc', '#fff6d8', alive), i % 2 ? 0.7 : 0.25));
  });
  // the wooden cross, patches of an old repair
  form(c, limb([[0, -top - 6], [0, low + 6]], [4.5, 4.5]), step('#4a3448', '#7a4326', alive), sh(8, 0, -3, 0, step('#8fb4cc', '#ffd9a0', alive), 0.7));
  form(c, limb([[-side - 6, 0], [0, -0.05 * long - bow], [side + 6, 0]], [4, 4.5, 4], 10), step('#4a3448', '#7a4326', alive));
  form(c, [[-0.36 * long, 0.12 * long], [-0.2 * long, 0.1 * long], [-0.17 * long, 0.27 * long], [-0.33 * long, 0.3 * long]], step('#a98d98', '#ffd070', alive), sh(-0.17 * long, 0.3 * long, -0.33 * long, 0.12 * long, step('#7a5f78', '#e07a34', alive), 0.5));
  void t;
}
/** Its tail with bows: hangs from [x, y] or streams in the wind. blown 0..1, way = direction in which it streams */
export function tail(ctx, t, x, y, size, alive, blown, way) {
  const points = [];
  for (let i = 0; i <= 9; i++) {
    const u = i / 9;
    const wave = Math.sin(t * mix(1.2, 5.2, blown) - u * 5.4);
    points.push([x + mix(12 * Math.sin(u * 5) + 3 * wave, way * 1.5 * size * u + 20 * wave * u, blown), y + mix(0.95 * size * u, 0.86 * size * u + 58 * wave * u, blown)]);
  }
  form(ctx, limb(points, points.map(() => 2.6), 30), step('#8a7084', '#ffe2a8', alive));
  for (let i = 2; i <= 9; i += 1.75) {
    const n = Math.min(8, Math.floor(i));
    const v = i - n;
    const [bx, by] = [mix(points[n][0], points[n + 1][0], v), mix(points[n][1], points[n + 1][1], v)];
    const a = Math.atan2(points[n + 1][1] - points[n][1], points[n + 1][0] - points[n][0]);
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(a + 0.3 * Math.sin(t * 6 - i) * blown);
    const b = size * 0.085;
    form(ctx, [[0, 0], [-b * 0.55, -b], [b * 0.55, -b * 0.9]], step('#9a7f90', '#ff9a3c', alive), sh(b, -b, -b, 0, step('#7a5f78', '#fff0c0', alive), 0.5));
    form(ctx, [[0, 0], [-b * 0.5, b * 0.9], [b * 0.6, b]], step('#8a6f84', '#ffcf6a', alive));
    ctx.restore();
  }
}
/** Where the kite is: [x, y, rotation, half its length, how alive, how filled, how blown] */
export function flight(t, p) {
  const lifts = smooth(p.picked - 0.12, p.idea + 0.75, t);
  const flies = smooth(p.given - 0.1, p.work + 0.12, t);
  const shakes = lin(p.side + 0.25, p.picked, t) * (1 - lifts);
  const bob = lifts * (16 * Math.sin(t * 1.9) + 7 * Math.sin(t * 3.3));
  const x = mix(NAIL.x + 6 * shakes * Math.sin(t * 17), 700, lifts) + mix(0, 60, flies) + lifts * 14 * Math.sin(t * 1.3);
  const y = mix(NAIL.y + LONG * 0.62 + 12, 474, lifts) - 34 * flies + bob;
  const turn = mix(0.1 + 0.03 * shakes * Math.sin(t * 15), -0.5, lifts) + 0.06 * flies + 0.05 * lifts * Math.sin(t * 1.7);
  return { x, y, turn, long: LONG * mix(1, 1.34, flies * 0.55 + lifts * 0.45), alive: smooth(p.picked, p.made, t), belly: mix(0.2 * shakes * Math.sin(t * 13), 0.9 + 0.2 * Math.sin(t * 6), lifts), blown: mix(0.1 * shakes, 1, lifts), lifts, flies, shakes };
}
/** The string: from the cross of the kite to the hub of the machine. slack 1 = it lies on the floor */
export function string(ctx, [x0, y0], [x1, y1], slack, colour = '#ffe9c0', wide = 2.6) {
  const sag = 460 * slack;
  const points = [];
  for (let i = 0; i <= 14; i++) {
    const u = i / 14;
    points.push([mix(x0, x1, u) - 40 * slack * Math.sin(u * 9), Math.min(mix(y0, y1, u) + sag * Math.sin(Math.PI * u) ** 0.7, mix(1010, 940, u))]);
  }
  form(ctx, limb(points, points.map(() => wide), 40), colour);
}

/** How far the draught has blown the door open */
const draught = (t, p) => smooth(p.side - 0.2, p.side + 0.5, t) * 0.6 + 0.4 + 0.02 * Math.sin(t * 5) * lin(p.side + 0.4, p.side + 0.8, t);
export function lumber(ctx, t, s, { cam = null, kiteToo = true, doorway = null, man = 1, open = null, shift = 0, shine = 0, dusty = 1 } = {}) {
  const p = kitePlan(s);
  const turn = discTurn(t, fridayPlan(timesOf(s, '1.08', '1.10'))) * 1.15;
  const swings = open ?? draught(t, p);
  const lit = lin(0.3, 1, swings);
  const k = cam?.k ?? 1 + 0.008 * (t - p.from);
  const [cx, cy, sx, sy] = cam ? [cam.cx, cam.cy, cam.x, cam.y] : [W / 2, H / 2, W / 2, H / 2];
  ctx.save();
  ctx.translate(sx + shift, sy);
  ctx.scale(k, k);
  ctx.translate(-cx, -cy);
  withUnit(k, () => {
    // what one sees through the door
    ctx.save();
    ctx.beginPath();
    ctx.rect(DOOR.x, DOOR.y, DOOR.w, DOOR.h);
    ctx.clip();
    if (doorway) { // it lies further away than the door and has its own camera
      ctx.translate(cx, cy);
      ctx.scale(1 / k, 1 / k);
      ctx.translate(-sx - shift, -sy);
      withUnit(1 / k, () => doorway(ctx));
    } else beyond(ctx, t, p, turn, { man });
    ctx.restore();
    // the room round it, its wall lies in the light that comes in
    ctx.save();
    ctx.beginPath();
    ctx.rect(-600, -600, W + 1200, H + 1200);
    ctx.rect(DOOR.x + DOOR.w, DOOR.y, -DOOR.w, DOOR.h);
    ctx.clip('evenodd');
    ctx.fillStyle = '#0a0930';
    ctx.fillRect(-600, -600, W + 1200, H + 1200);
    ctx.drawImage(dark(), -40, -40, W + 80, H + 80);
    form(ctx, (c) => c.rect(-600, -600, W + 1200, H + 1200), rgba('#08082c', 0.62 * (1 - lit)));
    form(ctx, [[-600, 968], [W + 600, 968], [W + 600, 1500], [-600, 1500]], '#0d0c3a', sh(0, 1090, 0, 960, '#1d2f78', 0.6));
    form(ctx, [[DOOR.x, 968], [DOOR.x + DOOR.w, 968], [mix(DOOR.x + 300, DOOR.x + DOOR.w - 40, swings), 1300], [mix(DOOR.x + 60, DOOR.x - 900, swings), 1300]], '#2a78a8', sh(DOOR.x - 500, 1300, DOOR.x + 200, 960, '#132a6a', 0.8), sh(0, 1100, 0, 965, '#8fe6f2', 0.5));
    ctx.restore();
    const { x, y, w, h } = DOOR;
    form(ctx, (c) => { c.rect(x - 34, y - 34, w + 68, h + 34); c.rect(x + w, y, -w, h); }, '#16205e', sh(x - 40, 0, x - 4, 0, '#0a0b34', 0.8), sh(x + 2, 0, x - 20, 0, '#7fdcec', 0.9), sh(x + w - 2, 0, x + w + 24, 0, '#7fdcec', 0.8));
    leaf(ctx, swings);
    if (dusty > 0) dust(ctx, t, p, lit * dusty);
    nail(ctx, t, p, lit);
    if (kiteToo) theKite(ctx, t, p);
    else if (shine > 0) { const f = flight(t, p); halo(ctx, f.x - shift / k, f.y, f.long * 1.7, P.amber, 0.5 * f.alive * shine, { grain: 0.4 }); } // the kite is drawn by the way out, but its light lies behind the dark things
    ctx.drawImage(things(), -70 - 16 * Math.sin(t * 0.4), -60, 760, 1160);
  });
  ctx.restore();
}
/** The kite with its string and its tail, on its own: on the way out it stays while the room goes */
export function theKite(ctx, t, p, { line = true } = {}) {
  const f = flight(t, p);
  const [cos, sin] = [Math.cos(f.turn), Math.sin(f.turn)];
  const low = [f.x - sin * f.long * 1.18, f.y + cos * f.long * 1.18];
  const slack = (1 - smooth(p.picked - 0.42, p.picked + 0.06, t)) ** 1.5;
  const caught = smooth(p.side + 0.28, p.picked - 0.3, t); // the loose end lies on the floor, then the machine draws it in
  halo(ctx, f.x, f.y, f.long * 1.7, P.amber, 0.5 * f.alive, { grain: 0.4 });
  if (f.lifts < 1) { // its shadow on the wall
    ctx.save();
    ctx.globalAlpha *= 0.55 * (1 - f.lifts);
    ctx.translate(f.x - 46 - 90 * f.lifts, f.y + 26 + 40 * f.lifts);
    ctx.rotate(f.turn);
    form(ctx, [[0, -f.long * 0.62], [f.long * 0.62, 0], [0, f.long * 1.18], [-f.long * 0.62, 0]], '#070726');
    ctx.restore();
  }
  tail(ctx, t, ...low, f.long, f.alive, f.blown, -1);
  ctx.save();
  ctx.translate(f.x, f.y);
  ctx.rotate(f.turn);
  kite(ctx, f.long, f.alive, f.belly, t);
  ctx.restore();
  if (!line) return;
  const end = [mix(1010, HUB.x, caught), mix(1000, HUB.y, caught) - 60 * Math.sin(Math.PI * caught)];
  string(ctx, [f.x, f.y], end, slack, step('#c9b4b8', '#ffe9c0', 0.4 + 0.6 * f.alive));
}
/** The nail and the label under it: they stay when the kite has gone */
function nail(ctx, t, p, lit) {
  const shows = lit * lin(p.side + 0.1, p.side + 0.5, t);
  form(ctx, circlePts(NAIL.x, NAIL.y, 7, 16), '#8fd6e6', sh(NAIL.x - 6, NAIL.y + 6, NAIL.x + 2, NAIL.y - 2, '#1a1c5a', 0.8));
  if (shows <= 0) return;
  const [x, y] = [NAIL.x + 40, 122];
  form(ctx, [[x - 262, y - 52], [x + 262, y - 56], [x + 258, y + 40], [x - 258, y + 44]], step('#1a2260', '#d9d0d8', shows), sh(x - 262, y + 60, x + 60, y - 40, step('#11164a', '#7f86b8', shows), 0.8), sh(x + 280, y, x + 120, y, step('#1a2260', '#f4fbff', shows), 0.7));
  type(ctx, 'HIS OLD IDEA', x, y + 22, { size: 74, font: 'serif', sp: 4, align: 'center', color: '#1a1646', a: shows });
}
/** Dust that has lain there for years: it hangs in the light, and when the kite is taken from the wall it falls off the cloth */
function dust(ctx, t, p, lit) {
  const random = prng(1100);
  const gust = 260 * smooth(p.side - 0.1, p.side + 1.2, t) + 40 * Math.max(0, t - p.side);
  for (let i = 0; i < 130; i++) {
    const [x0, y0, size, phase] = [200 + 1500 * random(), 80 + 860 * random(), 1.3 + 3 * random(), 7 * random()];
    const x = x0 - gust * (0.5 + 0.8 * random()) + 16 * Math.sin(t * 0.7 + phase);
    const y = y0 - 60 * Math.sin(gust * 0.004 + phase) + 12 * Math.cos(t * 0.5 + phase);
    const inBeam = Math.exp(-(((x - 800) / 520) ** 2));
    ctx.fillStyle = rgba('#d3f8ff', lit * inBeam * (0.3 + 0.5 * random()));
    ctx.beginPath();
    ctx.arc(x, y, size, 0, 7);
    ctx.fill();
  }
  const falls = t - p.picked;
  if (falls > 0 && falls < 2.2) for (let i = 0; i < 70; i++) {
    const [u, v, late] = [random() - 0.5, random(), 0.5 * random()];
    const age = falls - late;
    if (age < 0) continue;
    const x = NAIL.x + 360 * u + 40 * Math.sin(3 * age + 9 * u) - 60 * age;
    const y = NAIL.y + 60 + 470 * v + 130 * age ** 1.5;
    ctx.fillStyle = rgba('#e9dfe6', 0.6 * clamp(age * 5) * clamp(1.4 - age));
    ctx.beginPath();
    ctx.arc(x, y, 2 + 5 * random(), 0, 7);
    ctx.fill();
  }
}

// ── the way in: the camera draws back through a door that swings in the draught of the new machine ──
export const throughTheDoor = {
  k: 'fn', lead: 0.24, dur: 1.15, // A BETTER ONE has stood for 0.8 s when we leave
  fn(ctx, u, before, after, t, s) {
    if (u <= 0.001) { friday(ctx, t, s); return; }
    const next = timesOf(s, '1.10', '1.11');
    const q = fridayPlan(s);
    const { fresh, to, k: kNow } = discs(t, q);
    const [fx, fy] = to(fresh.x, fresh.y);
    const p = kitePlan(next);
    const back = smooth(0, 1, u);
    // the door is close to us, the machine far behind it: when we draw back, the door comes in from outside the picture, and the machine becomes only a little smaller
    const rest = 1 + 0.008 * (t - p.from);
    const now = [mix(fx, W / 2 + (HUB.x - W / 2) * rest, back), mix(fy, H / 2 + (HUB.y - H / 2) * rest, back)];
    const door = Math.exp(mix(Math.log(7.4), Math.log(rest), smooth(0, 0.96, u)));
    const small = HUB.r / (fresh.r * kNow);
    const seenAt = Math.exp(mix(0, Math.log(small * rest), back));
    lumber(ctx, t, next, {
      cam: { k: door, cx: HUB.x, cy: HUB.y, x: now[0], y: now[1] },
      open: mix(1, draught(t, p), smooth(0.15, 0.95, u)),
      dusty: smooth(0.12, 0.6, u), // seen from close by, its dust would be large pale discs all at once
      doorway: (c) => {
        const k1 = (seenAt * fresh.r * kNow) / HUB.r;
        c.save();
        c.translate(...now);
        c.scale(k1, k1);
        c.translate(-HUB.x, -HUB.y);
        withUnit(k1, () => beyond(c, t, p, discTurn(t, q) * 1.15, { man: 1 }));
        c.restore();
        const a = 1 - smooth(0.45, 0.85, u);
        if (a <= 0) return;
        c.save();
        c.globalAlpha *= a;
        c.translate(...now);
        c.scale(seenAt, seenAt);
        c.translate(-fx, -fy);
        withUnit(seenAt, () => friday(c, t, s));
        c.restore();
      },
    });
  },
};
