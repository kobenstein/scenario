// 3.05 to 3.13: the same little robot dances on every phone, the feed rolls through, a bow in front of a curtain, two shoes under its hem. Then the party, and who kneels under its bar.
import { art, at, clamp, even, form, H, halo, kf, lin, mix, orb, osc, P, personF, ring, s2, scaled, sh, type, W, zoomTo } from '../../../../bausatz/index.mjs';
import { glideTo, through } from './hook-parts.mjs';
import { flight } from './s6-fly.mjs';
import { personS } from '../../../../bausatz/index.mjs';
import { armTo } from './s6.mjs';
import { calm } from './s1.mjs';
import { looking, lookOn, pool as shadowPool, source } from './s4.mjs';
import { backdrop, FRAME, once, outside, pool, settled, STEEL, TAR, veil } from './s3.mjs';
import { capsule, CAST, head, label, matter, other, oval, part, plank, put, robotF, robotS, SHELL, spotOf } from './signs.mjs';

const VIOLET = [[0, '#0d0a2e'], [0.3, '#2c1f66'], [0.6, '#5a3fa0'], [0.84, '#b07bc0'], [1, '#ffd9b0']];
const GREEN = [[0, '#071d2c'], [0.3, '#12505a'], [0.6, '#2f8f82'], [0.84, '#a9d49a'], [1, '#ffeab0']]; // the lift and the phones. Violet begins only with the curtain
const CURTAIN = matter('#5d3f9e', '#d9a6d8', '#1d1550', '#ffe0c0');
export const HUMAN = matter(P.g2, P.g0, '#8a5528', '#ffffff'); // the light of a person's mind, where otherwise the cyan one burns
const LANTERN = '#ffc56e';

// ── the dance ──
const BEAT = 0.52;
/** Arms, hips and head of the little robot at t. Every copy of the video shows the same step at the same time */
export function dance(t) {
  const beat = t / BEAT;
  const side = Math.sin(Math.PI * beat);
  const snap = Math.sign(side) * Math.abs(side) ** 0.5;
  return {
    ph: beat / 2, amp: 0.55, lean: 0.13 * snap, tilt: -0.2 * snap, turn: 0.5 * snap, nod: 8 * Math.abs(side),
    left: { to: [mix(-300, -230, (snap + 1) / 2), mix(-1010, -560, (snap + 1) / 2)], pose: 'reach', bend: 1 },
    right: { to: [mix(230, 300, (snap + 1) / 2), mix(-560, -1010, (snap + 1) / 2)], pose: 'reach', bend: -1 },
  };
}

// ── 3.05: the lift ──
const DOOR = matter('#565fa8', '#d6d2ee', '#1a1f5c', '#fff0d2');
const doorPicture = () => art('lift door', 980, H + 40, (c) => {
  part(c, plank(0, 0, 980, H + 40), DOOR, [500, -500], { edge: 0, wrap: 0.6 });
  for (let x = 40; x < 960; x += 46) form(c, plank(x, 0, 2, H + 40), '#6d76bd');
  part(c, plank(120, 90, 740, 900, 10), DOOR, [500, -500], { edge: 0.01, wrap: 0.5 });
  form(c, plank(972, 0, 8, H + 40), '#0b0e34');
  form(c, plank(0, 0, 8, H + 40), '#0b0e34');
});
/** Both doors, open 0 = shut, 1 = as far as they go when people get in, 1.2 = gone */
function liftDoors(ctx, open) {
  const gap = 810 * open;
  if (gap > 965) return;
  ctx.drawImage(doorPicture(), -20 - gap, -20);
  ctx.save();
  ctx.translate(W + 20 + gap, -20);
  ctx.scale(-1, 1);
  ctx.drawImage(doorPicture(), 0, 0);
  ctx.restore();
}
const CROWD = [ // who stands in the lift: person, x, feet, height, how far the phone sticks out
  [other(3), 560, 1150, 830], [other(1), 1370, 1140, 800], [other(0), 960, 1180, 860],
  [other(4), 720, 1420, 1080], [other(5), 1230, 1430, 1090], [other(2), 270, 1380, 1000], [other(6), 1650, 1390, 1010],
];
const PHONE = [0, -520]; // on a person: the middle of the phone
const stageOf = ([, x, y, h]) => [x, y + (PHONE[1] * h) / 1000, h];
function holder(ctx, [who, x, y, h], t, i, hidden, video) {
  const [wide, tall] = [Math.ceil(0.8 * h), Math.ceil(1.06 * h)];
  const rider = art(`rider ${i}`, wide, tall, (c) => personF(c, wide / 2, tall, h, { ...who, t: i, arms: 'carry', loadW: 210, nod: -1, turn: 0.12 * Math.sin(i * 2.3), l: 0.5, r: 0.5, shade: 0.75, load: () => {} }));
  ctx.drawImage(rider, x - wide / 2, y - tall);
  const [px, py] = stageOf([who, x, y, h]);
  scaled(ctx, px, py, h / 1000, (c) => { // the phone lies flat on both hands, its screen is a small dance floor
    halo(c, 0, -110, 330, '#8fe9ff', 0.55, { grain: 0.35 });
    part(c, [[-106, 40], [106, 40], [82, -34], [-82, -34]], TAR, [0, -600], { edge: 0.05 });
    form(c, [[-94, 34], [94, 34], [73, -28], [-73, -28]], '#bdf3ff', sh(0, 40, 0, -30, '#4d7fe0', 0.6));
    if (i === 4 && !hidden) robotF(c, 0, 12, 270, { ...dance(t), who: SHELL.day, lamp: [-300, -900], mind: 0.7 });
    if (i !== 4) c.drawImage(video, -180, 12 - 350, 360, 380);
  });
}
const LAMP_OF_LIFT = [960, -300];
export function lift(ctx, t, s, { hide = -1, doors = 1 } = {}) {
  backdrop(ctx, 'lift', (x, y) => 0.14 + 0.62 * pool(960, 40, 760, 0.75)(x, y), GREEN);
  for (const x of [330, 640, 960, 1280, 1590]) form(ctx, plank(x - 2, -20, 4, 960), '#0b2b3a');
  part(ctx, plank(180, 560, 1560, 20, 8), STEEL, LAMP_OF_LIFT, { edge: 0.2 });
  form(ctx, [[560, -20], [1360, -20], [1290, 44], [630, 44]], '#fff0d0');
  halo(ctx, 960, 30, 620, '#ffd9a8', 0.5, { flat: 0.5 });
  const video = once((c) => robotF(c, 360, 700, 540, { ...dance(t), who: SHELL.day, lamp: [-240, -1124], mind: 0.7 })); // every phone shows the same
  CROWD.forEach((person, i) => {
    if (i === 3) veil(ctx, FRAME, '#07202e', 0.32);
    if (!outside(ctx, person[1], person[2] - person[3] / 2, person[3] * 0.6)) holder(ctx, person, t, i, i === hide, video);
  });
  if (doors) liftDoors(ctx, 1);
}
/** 3.04 to 3.05: the gate of the hall shuts, and it is the door of a lift that opens again */
export const doorsShut = () => ({
  k: 'fn', lead: 0.55, dur: 1.2,
  fn(ctx, u, before, after) {
    const shut = s2(lin(0, 0.44, u));
    const open = s2(lin(0.5, 1, u));
    if (open <= 0) before(ctx);
    else after(ctx);
    if (u < 1) liftDoors(ctx, open > 0 ? open : 1.2 * (1 - shut));
  },
});

// ── 3.06: the feed ──
const [WIDE, TALL] = [540, 960];
const PANES = [[90, 60], [690, 60], [1290, 60]];
const lands = (s) => [s.w('dancing') - 0.2, s.w('backflips') - 0.12, s.w('serving') + 0.02];
const bit = (key, draw) => art(`feed ${key}`, WIDE, TALL, draw);
const FILLER = [ // what else rolls by, only ever seen in a hurry
  () => bit('sun', (c) => { form(c, plank(0, 0, WIDE, TALL), '#5a3fa0', sh(0, 0, 0, 700, '#ffb878', 0.9)); form(c, oval([270, 560], 130), '#ffe9b0'); form(c, plank(0, 610, WIDE, 360), '#2c1f66'); }),
  () => bit('plate', (c) => { form(c, plank(0, 0, WIDE, TALL), '#a86a8e'); part(c, oval([270, 480], 210), matter('#eadfcb', '#fffaf0', '#8f7fb4', '#ffffff'), [100, 0]); part(c, oval([270, 480], 130), matter('#d9893d', '#ffd98a', '#7a3f2c', '#fff0c0'), [100, 0]); }),
  () => bit('car', (c) => { form(c, plank(0, 0, WIDE, TALL), '#27408f', sh(0, 960, 0, 300, '#0d0a2e', 0.9)); part(c, even([[60, 620, 1], [90, 520], [200, 420], [360, 420], [470, 530], [490, 620, 1]], 80), matter('#7fc6d8', '#eaffff', '#2a5480', '#ffffff'), [100, 0]); form(c, oval([160, 620], 46), '#0d0a2e'); form(c, oval([400, 620], 46), '#0d0a2e'); }),
];
const floorOf = (c, key, low, high, y = 760) => {
  c.drawImage(bit(key, (q) => {
    form(q, plank(0, 0, WIDE, TALL), low, sh(270, 0, 270, 700, high, 0.85), orb(270, 420, 420, high, 0.7, 0.8));
    form(q, plank(0, y, WIDE, TALL - y), low, sh(0, y, 0, TALL + 80, '#0d0a2e', 0.9), orb(270, y + 20, 330, high, 0.7, 0.35));
  }), 0, 0);
};
const DANCER = [270, 555, 320]; // in its pane: middle and half height
/** What the three windows show. In px of the pane */
const VIDEOS = [
  (c, t) => {
    floorOf(c, 'dance', '#3a2a86', '#7f6ae0');
    for (const [x, colour] of [[90, '#8fe9ff'], [450, '#ffb0e0']]) form(c, [[x, -10], [x + 130 * Math.sin(t * 3 + x), 780], [x + 150 + 130 * Math.sin(t * 3 + x), 780]], null, sh(x, 0, x, 780, colour, 0.3));
    shadowPool(c, 270, 852, 170, 26, 0.6);
  },
  (c, t, s) => {
    floorOf(c, 'flip', '#1e3f7c', '#79b6e6', 800);
    const land = lands(s)[1];
    const turn = (t - land + 0.35) / 1.25;
    const spot = (v) => [270 - 186 * Math.cos(Math.PI * v), 708 - 430 * Math.sin(Math.PI * v), -2 * Math.PI * v]; // the way of his hips, and how far he has turned
    const body = (q, v, who) => {
      const [x, y, angle] = spot(v);
      const tuck = Math.sin(Math.PI * clamp(v));
      q.save();
      q.translate(x, y);
      q.rotate(angle);
      robotS(q, 0, 112, 236, { who, lamp: [-200, -700], crouch: 0.9 * tuck, bow: 0.5 * tuck, near: { to: [mix(210, 250, tuck), mix(-1000, -420, tuck)], bend: 1 }, far: { to: [mix(180, 230, tuck), mix(-1010, -430, tuck)], bend: 1 } });
      q.restore();
    };
    const leg = Math.floor(turn / 1.3);
    const way = s2(clamp((turn - leg * 1.3) / 1.12)) * 0.4 + 0.6 * clamp((turn - leg * 1.3) / 1.12);
    const now = leg % 2 ? 1 - way : way; // over, and backwards over again
    for (let i = 0; i < 6; i++) {
      const v = i / 5;
      if (leg <= 0 && v >= now - 0.05) continue;
      c.save();
      c.globalAlpha *= 0.8;
      c.drawImage(bit(`flip pose ${i}`, (q) => body(q, v, SHELL.moon)), 0, 0);
      c.restore();
    }
    shadowPool(c, spot(clamp(now))[0], 812, 90, 14, 0.5);
    body(c, clamp(now), SHELL.day);
  },
  (c, t) => {
    floorOf(c, 'serve', '#5a2f7e', '#e09ac0', 830);
    for (const [x, r] of [[70, 34], [190, 22], [420, 40], [500, 24]]) form(c, oval([x + osc(t, 6, x), 240 + r * 3], r), '#ffd9b0', orb(x, 240 + r * 3, r, '#fff6e0', 0.8));
    for (const [i, x] of [[0, 60], [1, 470]]) c.drawImage(bit(`guest ${i}`, (q) => personF(q, x, 850, 470, { ...other(i + 6), t: 0, l: 0.2, r: 0.2, shade: 0.9 })), osc(t, 5, i * 2), 0);
    shadowPool(c, 210, 878, 170, 22, 0.6);
  },
];
const SERVER = [196, 560, 320];
/** The tray with its glasses, middle of its lower side at x, y */
export function tray(ctx, x, y, w, t, { angle = 0, lamp = [x, y - 900], slosh = 0 } = {}) {
  scaled(ctx, x, y, w / 100, (c) => {
    part(c, plank(-50, -4, 100, 5, 2), STEEL, [0, -200], { edge: 0.3 });
    for (const [gx, tall] of [[-34, 27], [-13, 31], [10, 26], [32, 30]]) flute(c, gx, -4, tall, 0.62, slosh + 0.04 * Math.sin(t * 4 + gx));
  }, angle);
  void lamp;
}
/** A tall glass, foot at x, y. full 0..1, tilt of what is in it in radians */
function flute(c, x, y, tall, full, tilt = 0) {
  const w = tall * 0.21;
  form(c, [[x - w * 0.86, y], [x + w * 0.86, y], [x + w, y - tall], [x - w, y - tall]], '#c9c0f4', sh(x - w, y, x + w, y, '#ffffff', 0.5));
  const top = y - tall * full;
  form(c, [[x - w * 0.76, y - tall * 0.07], [x + w * 0.76, y - tall * 0.07], [x + w * 0.86, top + w * tilt], [x - w * 0.86, top - w * tilt]], P.g2, sh(x - w, top, x + w, y, '#fff0b0', 0.6));
}
const server = (ph) => ({ ph, amp: 0.5, near: { to: [250, -690], bend: 1, pose: 'flat', angle: 0 }, look: 1 });
export function feed(ctx, t, s, { hide = -1 } = {}) {
  backdrop(ctx, 'feed', (x, y) => 0.1 + 0.34 * pool(960, 560, 1100, 0.7)(x, y), GREEN);
  PANES.forEach(([x, y], i) => {
    const land = lands(s)[i];
    if (outside(ctx, x + WIDE / 2, y + TALL / 2, 570)) return;
    const start = s.r('3.06') - 0.6;
    const from = 2 + i; // not more, or it flickers
    const pos = i === 0 ? 0 : from * (1 - (1 - s2(lin(start, land, t)) * 0.75 - 0.25 * lin(start, land, t))) - from + 0.045 * ring(t - land, 3.2, 7);
    part(ctx, plank(x - 16, y - 16, WIDE + 32, TALL + 32, 34), TAR, [960, -400], { edge: 0.02 });
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, WIDE, TALL, 22);
    ctx.clip();
    for (let k = Math.floor(pos); k <= Math.ceil(pos); k++) {
      const top = y + (k - pos) * -TALL;
      if (Math.abs(top - y) >= TALL) continue;
      ctx.save();
      ctx.translate(x, top);
      if (k >= 0) {
        VIDEOS[i](ctx, t, s);
        if (i === 0 && hide !== 0) robotF(ctx, 270, 545 + 330, 640, { ...dance(t), who: SHELL.day, lamp: [100, -600], mind: 0.7 });
        if (i === 2 && hide !== 2) serving(ctx, SERVER[0], SERVER[1] + SERVER[2], 2 * SERVER[2], t, 1);
      } else {
        ctx.drawImage(FILLER[(((k + i) % 3) + 3) % 3](), 0, 0);
        veil(ctx, plank(0, 0, WIDE, TALL), '#5a4aa0', 0.66); // pale, so that nothing flashes while it rolls
      }
      ctx.restore();
    }
    ctx.restore();
  });
}
const PH = (t) => (t * 0.9) % 1;
/** The robot with the tray, has 1..0 = he holds it … it stands next to him on the floor */
function serving(ctx, x, y, h, t, has, pose = {}) {
  const own = server(PH(t));
  const spots = robotS(ctx, x, y, h, { who: SHELL.day, lamp: [x - 200, y - 1200], mind: 0.7, ...own, amp: 0.5 * has, near: { ...own.near, to: [mix(170, 250, has), mix(-420, -690, has)] }, ...pose });
  tray(ctx, mix(x + 0.47 * h, spots.hand[0] + 0.02 * h, has), mix(y - 0.006 * h, spots.hand[1] - 0.024 * h, has), 0.38 * h, t);
}
/** 3.05 to 3.06: into one of the phones */
export const intoTheFeed = (next) => ({
  k: 'fn', lead: 0.5, dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    const [x, y, h] = stageOf(CROWD[4]);
    const own = (270 * h) / 1000;
    flight(ctx, u, (c) => lift(c, t, s, { hide: 4 }), (c) => feed(c, t, next.s, { hide: 0 }), {
      a: [x, y + 0.012 * h - own / 2, own / 2], b: [PANES[0][0] + DANCER[0], PANES[0][1] + DANCER[1], 320], m: [700, 560, 400],
      edge: (r) => plank(-0.8 * r, -1.35 * r, 1.6 * r, 2.4 * r, 0.07 * r),
      carrier: (c, [cx, cy, r], v) => robotF(c, cx, cy + r, 2 * r, { ...dance(t), who: SHELL.day, lamp: [cx - mix(2.222, 0.531, v) * r, cy - mix(5.756, 3.609, v) * r], mind: 0.7 }), // lit as in the picture it comes from and as in the one it goes to
    });
    void before; void after;
  },
});

// ── 3.07, 3.08: the curtain ──
const HEM = 838;
const SHOES = [1290, 898];
const BOW = [640, 960, 700]; // where the robot stands, and how tall he is
const curtainView = (t, s) => glideTo({ s: 1, x: 960, y: 540 }, { s: 4.2, x: 1262, y: 846 }, s2(lin(s.w('trick') + 0.12, s.r('3.08') + 0.55, t)) * 0.95 + 0.05 * lin(s.r('3.07'), s.r('3.09'), t));
const weight = (t, s) => kf(t, [[s.w('trick') + 0.4, -1], [s.r('3.08') + 0.12, -1], [s.r('3.08') + 0.4, 1, s2], [s.w('right') - 0.02, 1], [s.w('right') + 0.28, -1, s2]]);
/** Two shoes seen from the front, somebody stands in them. lean −1..1 = on which foot the weight is */
export function shoes(ctx, x, y, w, lean, { lamp = [x - 500, y - 700], legs = 180 } = {}) {
  const LEATHER = matter('#8d5638', '#ffcf8e', '#3a2148', '#fff0c8');
  const CLOTH = matter('#33407e', '#8b96d6', '#141a48', '#c4ccf4');
  const SOLE = matter('#d8c6b8', '#fff4dc', '#6a5a8e', '#ffffff');
  scaled(ctx, x, y, w / 100, (c) => {
    const near = [(lamp[0] - x) / (w / 100), (lamp[1] - y) / (w / 100)];
    for (const side of [-1, 1]) {
      const free = clamp(-side * lean); // the foot without weight comes up on its toe
      const lift = 7 * free;
      const sx = side * 27 + side * 2 * free;
      veil(c, oval([sx + 6, 1], 25 - 3 * free, 4), '#0d0a2e', 0.6);
      part(c, [[sx - 11 - lift * 0.1, -30 - lift], [sx + 11, -30 - lift], [sx + 14 - side * 3, -legs], [sx - 13 - side * 3, -legs]], CLOTH, near, { edge: 0.06 });
      part(c, even([[sx - 20, 0, 1], [sx - 21, -7, 1], [sx + 21, -7, 1], [sx + 20, 0, 1]], 40), SOLE, near, { edge: 0.1 });
      part(c, even([[sx - 20, -7, 1], [sx - 21, -17], [sx - 14, -27 - lift * 0.6], [sx - 12, -36 - lift, 1], [sx + 12, -36 - lift, 1], [sx + 14, -27 - lift * 0.6], [sx + 21, -17], [sx + 20, -7, 1]], 90, 0.5), LEATHER, near, { edge: 0.05 });
      part(c, even([[sx - 19, -8, 1], [sx - 17, -18], [sx, -23], [sx + 17, -18], [sx + 19, -8, 1]], 50, 0.5), LEATHER, near, { edge: 0.07 });
      for (let k = 0; k < 3; k++) part(c, capsule([sx - 7 + k, -25 - k * 3.4 - lift * 0.7], [sx + 7 - k, -25 - k * 3.4 - lift * 0.7], 1), SOLE, near, { edge: 0.3 });
    }
  });
}
/** A heavy curtain from x0 to x1. Its hem at hem(x), folds of about 70 px, somebody behind it pushes it out at `bulge` */
export function curtain(ctx, x0, x1, top, hem, t, { bulge = null, lamp = [700, -300], cloth = CURTAIN, fold = 74, live = 1 } = {}) {
  const count = Math.round((x1 - x0) / fold);
  const edgeOf = (i) => x0 + ((i + (i % count ? 0.3 * Math.sin(i * 2.4) : 0)) / count) * (x1 - x0); // no two folds are equally wide
  for (let i = 0; i < count; i++) {
    const [a, b] = [edgeOf(i), edgeOf(i + 1)];
    if (outside(ctx, (a + b) / 2, (top + hem(a)) / 2, Math.hypot(b - a, hem(a) - top) / 2 + 30)) continue;
    const light = Math.exp(-(((a - lamp[0]) / 620) ** 2));
    const [al, bl] = [a + osc(t, 5 * live, i * 0.8, 0.8), b + osc(t, 5 * live, (i + 1) * 0.8, 0.8)];
    const low = Array.from({ length: 13 }, (_, k) => [mix(bl + 1, al - 1, k / 12), hem(mix(b, a, k / 12)) + 9 * Math.sin((Math.PI * k) / 12)]);
    form(ctx, [[a - 1, top], [b + 1, top], ...low], cloth.dark, sh(b, 0, mix(a, b, 0.05), 0, cloth.ground, 0.95), sh(mix(a, b, 0.75), 0, mix(a, b, 0.22), 0, cloth.lit, 0.16 + 0.5 * light));
    form(ctx, [...low.map(([x, y]) => [x, y - 20]), ...low.map(([x, y]) => [x, y - 16]).reverse()], cloth.dark);
  }
  void bulge;
}
const hemOf = (t, s) => (x) => {
  const near = Math.exp(-(((x - SHOES[0]) / 190) ** 4));
  const draught = s2(lin(s.w('trick') - 0.35, s.w('trick') + 0.05, t));
  const up = s2(lin(s.w('right') - 0.1, s.w('right') + 0.4, t));
  return mix(908, HEM, near * draught) - 46 * near * up;
};
export function bowed(ctx, t, s, { hide = false } = {}) {
  through(ctx, curtainView(t, s), (c) => {
    // behind it: a slit of warm light, and whoever stands there
    form(c, plank(-300, 700, 2600, 260), '#6a3a4e', orb(SHOES[0] + 40, 900, 420, LANTERN, 0.95, 0.45));
    form(c, plank(-300, SHOES[1] - 16, 2600, 60), '#8a5548', orb(SHOES[0] + 40, 900, 330, '#ffdf9e', 0.95, 0.2));
    shoes(c, ...SHOES, 128, weight(t, s), { lamp: [1600, 300] });
    curtain(c, -260, 2180, -300, hemOf(t, s), t, { lamp: [660, 0] });
    // the boards of the stage
    form(c, plank(-300, 916, 2600, 700), '#43307e', orb(680, 990, 900, '#d99ac8', 0.75, 0.24), sh(0, 1100, 0, 960, '#0d0a2e', 0.5));
    form(c, plank(-300, 906, 2600, 13), '#1d1550');
    for (let x = -240; x < 2300; x += 132) form(c, [[960 + (x - 960) * 1, 919], [960 + (x - 960) * 1 + 3, 919], [960 + (x - 960) * 1.5 + 5, 1200], [960 + (x - 960) * 1.5, 1200]], '#2a1d62');
    form(c, [[SHOES[0] - 66, 919], [SHOES[0] + 66, 919], [SHOES[0] + 130, 990], [SHOES[0] - 170, 990]], null, sh(SHOES[0], 915, SHOES[0], 990, LANTERN, 0.75 * s2(lin(s.w('trick') - 0.35, s.w('trick') + 0.1, t))));
    // the spotlight
    c.save();
    c.globalAlpha *= 0.3;
    form(c, [[470, -300], [640, -300], [1000, 1000], [330, 1000]], null, sh(560, -200, 660, 1100, '#ffe3bd', 0.9));
    c.restore();
    shadowPool(c, BOW[0] + 70, BOW[1] - 6, 230, 30, 0.6);
    if (!hide) bowing(c, ...BOW, t, s, 0);
  });
}
const bowOf = (t, s) => kf(t, [[s.r('3.07') - 0.1, 0], [s.r('3.07') + 0.6, 1.05, s2], [s.w('trick') - 0.35, 1.0], [s.w('trick') + 0.4, 0.2, s2]]);
function bowing(ctx, x, y, h, t, s, has) {
  const bow = bowOf(t, s);
  serving(ctx, x, y, h, t, has, { bow: 0.95 * bow, nod: 0.3 * bow, near: { to: [mix(120, 250, has), mix(-560, -690, has)], bend: has > 0.5 ? 1 : 1, pose: 'flat' }, far: { to: [mix(-60, -330, bow), mix(-420, -640, bow)], bend: -1 } });
}
/** 3.06 to 3.07: the waiter steps out of his video onto a stage */
export const outOfTheFeed = (next) => ({
  k: 'fn', lead: 0.5, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    const view = curtainView(t, next.s);
    const passed = next.a - 0.5 + 0.3 * 1.15; // from here on the phones stand still, they fly past anyway
    const phones = (c) => (t < passed ? feed(c, t, s, { hide: 2 }) : c.drawImage(art('feed flies past', W, H, (d) => feed(d, passed, s, { hide: 2 })), 0, 0));
    flight(ctx, u, phones, (c) => bowed(c, t, next.s, { hide: true }), {
      a: [PANES[2][0] + SERVER[0], PANES[2][1] + SERVER[1], 320], b: [W / 2 + (BOW[0] - view.x) * view.s, H / 2 + (BOW[1] - BOW[2] / 2 - view.y) * view.s, (BOW[2] / 2) * view.s], m: [1000, 560, 460],
      edge: (r) => plank(-0.84 * r, -1.65 * r, 1.68 * r, 2.7 * r, 0.06 * r),
      carrier: (c, [cx, cy, r], v) => {
        const has = 1 - s2(lin(0.36, 0.56, v));
        if (has > 0.999) serving(c, cx, cy + r, 2 * r, t, 1);
        else bowing(c, cx, cy + r, 2 * r, t, next.s, has);
      },
    });
    void before; void after;
  },
});

// ── 3.09 to 3.11: the bar, the party on it and the people under it ──
const TOP = 566;
const FLOOR = 946;
const BAR = [150, 1770];
const TWO = [650, 1270]; // where the two robots stand
const TALLEST = 740;
const PARTY = [820, -400];
const barView = (t, s) => {
  const down = s2(lin(s.r('3.10') - 0.45, s.w('scenes') - 0.05, t));
  const out = s2(lin(s.r('3.11') - 0.3, s.w('trick') + 0.05, t));
  const near = { s: 1.42, x: 960, y: 706 }; // their hands on the levers, and above them his hands
  const first = { s: 1 + 0.05 * lin(s.a - 0.5, s.r('3.10'), t), x: 960, y: 540 };
  return out > 0 ? glideTo(near, { s: 1.0, x: 960, y: 540 }, out) : glideTo(first, near, down);
};
const rolled = (t, s) => s2(lin(s.r('3.10') - 0.3, s.w('scenes') + 0.1, t));
/** What a robot does with his arms at t: i = 0 pours, 1 talks. The people under the bar do the same with theirs. Values are heights and swings 0..1 */
function acting(t, s, i) {
  const pour = s2(lin(s.w('poured') - 0.45, s.w('poured') + 0.1, t)) * (1 - s2(lin(s.w('chatted') + 0.2, s.w('chatted') + 0.8, t)));
  const later = s2(lin(s.r('3.10') + 0.2, s.r('3.10') + 0.7, t)) * (0.5 + 0.5 * Math.sin(t * 2.3 + i));
  const talk = s2(lin(s.w('chatted') - 0.3, s.w('chatted') + 0.1, t));
  return i === 0 ? { pour: Math.max(pour, later * 0.9), talk: 0.2 * talk, lean: 0.02 * Math.sin(t * 1.4) } : { pour: 0.75 * s2(lin(s.w('poured') - 0.3, s.w('poured') + 0.25, t)) * (1 - talk) + 0.3 * later, talk: talk * (0.55 + 0.45 * Math.sin(t * 5.2)), lean: 0.05 * Math.sin(t * 1.9) * talk };
}
const BOTTLE = matter('#3f8f8a', '#d6fff0', '#173a5c', '#ffffff');
/** A bottle in a hand, held at its middle, neck to the right, 150 units long */
export function bottle(c, near = [0, -400]) {
  part(c, even([[-74, -20], [-70, -23, 1], [18, -23], [44, -9], [78, -8, 1], [78, 8, 1], [44, 9], [18, 23], [-70, 23, 1], [-74, 20]], 90, 0.4), BOTTLE, near, { edge: 0.08 });
  form(c, plank(-52, -23, 48, 46), '#f1e4d0', sh(0, -23, 0, 23, '#8f7fb4', 0.6));
  form(c, plank(68, -9, 12, 18, 2), P.g3);
}
function barRobot(ctx, x, t, s, i) {
  const { pour, talk, lean } = acting(t, s, i);
  const flip = i === 1 ? -1 : 1;
  const glassX = x + flip * 178;
  const full = i === 0 ? lin(s.w('poured'), s.w('poured') + 1.4, t) * 0.82 : 0.7;
  const glass = () => flute(ctx, glassX, TOP, 84, 0.1 + full, 0);
  const pouring = { to: [flip * mix(250, 196, pour), mix(-560, -735, pour)], bend: flip, pose: 'cup', angle: flip > 0 ? mix(-0.7, 0.75, pour) : Math.PI - mix(-0.7, 0.75, pour), inside: (c) => scaled(c, 66, 16, 1.7, (q) => bottle(q)) };
  const free = { to: [-flip * mix(210, 330, talk), mix(-520, -800, talk)], bend: -flip, pose: talk > 0.3 ? 'reach' : 'rest' };
  glass();
  robotF(ctx, x, 940, TALLEST, { who: SHELL.hall, lamp: PARTY, lean, tilt: 0.1 * talk * -flip, turn: flip * mix(0.7, i === 1 ? 1 : 0.4, talk), nod: 10 * pour, mind: rolled(t, s), mindLight: HUMAN, ...(flip > 0 ? { right: pouring, left: free } : { left: pouring, right: free }) });
}
const UNDER = [[other(1), TWO[0]], [CAST.nightWoman, TWO[1]]];
const CRATE = matter('#8a5a4e', '#ffc98a', '#33204a', '#fff0c8');
const DESK = matter('#3a4186', '#c3b8ee', '#12164a', '#ffe0a8');
/**
 * Sits on a crate with a hand on each of two levers, and somewhere above them a robot does the same. x, y = where the feet stand, h = height of the person, way 1 | -1 = looks to the right or to the left
 * near, far 0..1 = how far the two levers are pushed · lamp in the picture
 */
function steerer(ctx, who, [x, y, h], way, { near, far, t, lamp }) {
  const size = h / 1000;
  const on = (px, py) => [x + way * px * size, y + py * size];
  const box = (px, py, w, tall, r) => plank(x + way * px * size - (way < 0 ? w * size : 0), y + py * size, w * size, tall * size, r * size);
  part(ctx, box(-150, -252, 220, 254, 8), CRATE, lamp, { edge: 0.05 });
  for (const py of [-172, -92]) form(ctx, box(-150, py, 220, 7, 0), CRATE.dark);
  const lever = (foot, push) => [on(foot, -408), on(foot + mix(-58, 74, push), -556 + 14 * push)];
  const stick = ([a, b]) => part(ctx, capsule(a, b, 10 * size, 8 * size), STEEL, lamp, { edge: 0.2 });
  const grip = ([, [px, py]], from, dim) => armTo(ctx, [x, y, h], who, [px - way * 34 * size, py + 12 * size], { from, flipped: way < 0, flip: way < 0, bend: -way, pose: 'closed', thick: 1.1, lamp, dim });
  const [front, back] = [lever(214, near), lever(268, far)];
  stick(back);
  grip(back, [-20, -546], 0.6);
  part(ctx, oval(back[1], 25 * size), GOLDEN, lamp, { edge: 0.12 });
  personS(ctx, x, y, h, { ...who, t, sit: 1, arms: 'none', nod: 0.45, flip: way < 0, l: 1, r: 0.55, shade: 0.35 });
  // the desk stands over the knees
  part(ctx, box(262, -380, 34, 382, 4), DESK, lamp, { edge: 0.1 });
  part(ctx, box(214, -14, 130, 16, 6), DESK, lamp, { edge: 0.2 });
  part(ctx, box(130, -418, 226, 54, 16), DESK, lamp, { edge: 0.1 });
  form(ctx, oval(on(322, -391), 9 * size), P.g1);
  stick(front);
  part(ctx, oval(front[1], 27 * size), GOLDEN, lamp, { edge: 0.12 });
  grip(front, [-34, -546], 0);
}
const GOLDEN = matter(P.g3, '#ffe9a8', '#7a4a3c', '#ffffff');
function puppeteer(ctx, [who, x], t, s, i) {
  const { pour, talk } = acting(t, s, i);
  const way = i === 1 ? -1 : 1;
  steerer(ctx, who, [x - way * 46, FLOOR + 4, 412], way, { near: pour, far: talk, t, lamp: [x - way * 220, 700] });
}
/** Little lamps on a cord from post to post */
function garland(c, t) {
  for (const [x0, x1, y] of [[-200, 560, 80], [560, 1360, 60], [1360, 2150, 90]]) {
    const on = (v) => [mix(x0, x1, v), y + 4 * v * (1 - v) * 110 + osc(t, 5, x0)];
    form(c, [...Array.from({ length: 25 }, (_, i) => on(i / 24)), ...Array.from({ length: 25 }, (_, i) => on(1 - i / 24)).map(([px, py]) => [px, py + 3])], '#1d1550');
    for (let i = 1; i < 12; i++) {
      const [px, py] = on(i / 12);
      halo(c, px, py + 14, 40, LANTERN, 0.55 + 0.25 * Math.sin(t * 2.6 + i * 2 + x0), { grain: 0.2 });
      form(c, oval([px, py + 13], 8, 10), '#fff0c0');
    }
  }
}
function lantern(c, x, y, t) {
  halo(c, x, y, 300, LANTERN, 0.75 + 0.05 * Math.sin(t * 5 + x), { grain: 0.4 });
  form(c, plank(x - 1.5, TOP + 20, 3, y - TOP - 46), '#1d1550');
  part(c, plank(x - 15, y - 26, 30, 9, 3), TAR, [x, y], { edge: 0.2 });
  form(c, plank(x - 13, y - 17, 26, 32, 5), '#fff0c0', sh(x - 13, y, x + 13, y, LANTERN, 0.7));
  part(c, plank(x - 16, y + 14, 32, 8, 3), TAR, [x, y], { edge: 0.2 });
}
export function party(ctx, t, s) {
  const view = barView(t, s);
  const up = rolled(t, s);
  const line = s2(lin(s.w('trick') - 0.1, s.w('trick') + 0.4, t));
  through(ctx, view, (c) => {
    backdrop(c, 'party', (x, y) => 0.08 + 0.55 * pool(820, 240, 640, 0.8)(x, y) + 0.3 * pool(1420, 330, 420, 0.9)(x, y), VIOLET, { over: 300 });
    c.save();
    c.globalAlpha *= 0.34;
    [[260, 0.24, '#ff9fd0'], [760, -0.12, '#ffd9a8'], [1220, 0.16, '#b69cff'], [1700, -0.26, '#8fdcff']].forEach(([x, lean, colour], i) => {
      const sway = lean + 0.13 * Math.sin(t * 1.1 + i * 1.7);
      form(c, [[x - 14, -60], [x + 14, -60], [x + 640 * sway + 170, TOP + 20], [x + 640 * sway - 170, TOP + 20]], null, sh(x, -100, x + 500 * sway, TOP + 60, colour, 0.85));
    });
    c.restore();
    for (const x of [260, 760, 1220, 1700]) part(c, [[x - 30, -80], [x + 30, -80], [x + 20, 6], [x - 20, 6]], TAR, [x, 300], { edge: 0.1 });
    garland(c, t);
    for (const [row, y] of [[4, 0], [3, 1], [2, 2], [1, 3]]) for (let k = 0; k < row; k++) flute(c, 960 + (k - (row - 1) / 2) * 31, TOP - y * 67, 64, 0.72);
    c.save(); // the robots end at the top of the bar
    c.beginPath();
    c.rect(-400, -400, 3000, TOP + 400);
    c.clip();
    TWO.forEach((x, i) => barRobot(c, x, t, s, i));
    c.restore();
    // under the bar
    form(c, plank(-400, FLOOR - 40, 2800, 600), '#2a1d62', orb(960, FLOOR, 1100, '#8a5fb0', 0.6, 0.3));
    form(c, plank(BAR[0], TOP + 10, BAR[1] - BAR[0], FLOOR - TOP - 10), '#4a2a4e', orb(TWO[0] - 200, 800, 420, '#c9764a', 0.8), orb(TWO[1] + 200, 800, 420, '#c9764a', 0.8), sh(0, TOP, 0, TOP + 130, '#1d1550', 0.6));
    form(c, plank(BAR[0], FLOOR - 12, BAR[1] - BAR[0], 30), '#7a4550');
    if (up > 0) {
      for (const x of [TWO[0] - 214, TWO[1] + 214]) lantern(c, x, 700, t);
      UNDER.forEach((person, i) => puppeteer(c, person, t, s, i));
      const [say, off] = [at(t, s.w('steering') - 0.12, 0.3, s2), s2(lin(s.r('3.11') - 0.1, s.r('3.11') + 0.4, t))];
      if (say * (1 - off) > 0) for (const [text, y] of [['STEERED', 716], ['BY PEOPLE', 796]]) type(c, text, 960, y + 8 * (1 - say), { size: 72, align: 'center', color: '#fff0cf', a: say * (1 - off) });
      const proof = s2(lin(s.w('steering') + 0.1, s.w('steering') + 0.4, t)) * (1 - off);
      if (proof > 0) source(c, ['ROBOTS STEERED REMOTELY'], 960, 858, { a: proof, color: '#fff0d2', align: 'center' });
    } else for (const x of TWO) shoes(c, x + 10, FLOOR + 2, 96, Math.sin(t * 1.7 + x), { lamp: [x, 700] });
    // the cloth, which goes up
    if (up < 1) {
      const hem = mix(FLOOR - 44, TOP + 12, up);
      form(c, plank(BAR[0], hem, BAR[1] - BAR[0], 40), null, sh(0, hem, 0, hem + 40, '#1d1550', 0.7));
      if (hem > TOP + 24) curtain(c, BAR[0], BAR[1], TOP + 10, () => hem, t, { lamp: [820, 0], cloth: CURTAIN, fold: 60, live: 0.5 });
    }
    for (const x of BAR) part(c, plank(x - 13, TOP + 16, 26, FLOOR - TOP + 4), TAR, PARTY, { edge: 0.1 });
    part(c, plank(BAR[0] - 40, TOP, BAR[1] - BAR[0] + 80, 26, 6), matter('#8d5a9a', '#ffd9b8', '#2c1f66', '#fff0d2'), PARTY, { edge: 0.06 });
    // where the body ends and the mind begins
    if (line > 0) {
      form(c, plank(960 - 1000 * line, TOP + 9, 2000 * line, 7), P.g1);
      const [one, two] = [at(t, s.w('gives') - 0.16, 0.26, s2), at(t, s.w('away') - 0.16, 0.26, s2)];
      type(c, 'BODY', 72, 470 + 12 * (1 - one), { size: 128, color: '#fff0cf', a: one });
      type(c, 'MIND', 960, 826 + 12 * (1 - two), { size: 150, align: 'center', color: P.g1, a: two });
    }
  });
  // the guests, dark in front of it all. They are out of the picture before we look under the cloth
  const off = s2(lin(s.r('3.10') - 0.5, s.r('3.10') + 0.35, t));
  if (off < 1) for (const [i, x, y, h, back] of [[0, 170, 1500, 1120, 1], [2, 950, 1410, 760, 1], [7, 1080, 1430, 780, 1], [5, 1800, 1560, 1180, 1]]) {
    const way = Math.sign(x - 960) || 1;
    personF(ctx, x + way * 1000 * off + osc(t, 10, i), y + osc(t, 6, i * 2, 1.3), h, { ...other(i), t: t + i, back, away: 0.6, turn: x < 960 ? 0.7 : -0.6, l: 0.12, r: 0.12, shade: 1, arms: 'down' });
  }
  // under the string of lamps. Who steers them stands there only once we have seen it
  source(ctx, ['TESLA “WE, ROBOT” EVENT', 'OCT 2024'], 74, 250, { a: s2(lin(s.w('Tesla') - 0.35, s.w('Tesla') - 0.05, t)) * (1 - s2(lin(s.r('3.10') - 0.5, s.r('3.10') - 0.2, t))), color: '#fff0d2' });
}
const COAT = matter('#2a1c5c', '#b98ad0', '#0d0a2e', '#ffd9b0');
/** 3.08 to 3.09: a guest walks by close to us. Behind the coat the same two shoes, but the curtain is the cloth of a bar, and we step back from it */
export const sameShoes = () => ({
  k: 'fn', lead: 0.45, dur: 1.3,
  fn(ctx, u, before, after, t, s) {
    const view = curtainView(t, s);
    const seat = [W / 2 + (SHOES[0] - view.x) * view.s, H / 2 + (SHOES[1] - 20 - view.y) * view.s, 64 * view.s];
    const wide = 520;
    const x = mix(W + wide + 60, -wide - 60, lin(0, 0.62, u));
    const side = (from, to, draw) => {
      if (to <= from) return;
      ctx.save();
      ctx.beginPath();
      ctx.rect(from, 0, to - from, H);
      ctx.clip();
      draw();
      ctx.restore();
    };
    side(0, Math.min(W, x), () => before(ctx));
    side(Math.max(0, x), W, () => looking(ctx, zoomTo(lookOn([TWO[0] + 10, FLOOR - 22, 48], seat), { s: 1, x: 0, y: 0 }, s2(lin(0.3, 1, u))), after));
    if (u >= 0.62) return;
    const sway = 26 * Math.sin(u * 14);
    const coat = even([[x - 330, -60, 1], [x - 400, 300], [x - 470 + sway, 820], [x - 500 + 1.6 * sway, 1140, 1], [x + 480 + 1.6 * sway, 1140, 1], [x + 430 + sway, 760], [x + 340, 260], [x + 300, -60, 1]], 120, 0.4);
    part(ctx, coat, COAT, [x + 900, -500], { edge: 0.02, wrap: 0.3 });
    form(ctx, [[x + 20, -60], [x + 34, -60], [x + 66 + 1.6 * sway, 1140], [x + 40 + 1.6 * sway, 1140]], '#0d0a2e');
  },
});

// ── 3.12, 3.13: the body can do it, the mind is lent ──
const BIG = 2600;
const [FEET, SOLES] = [1880, 1596];
const LOW = { s: 0.74, x: 960, y: 770 }; // the bar cut open: above it he pours, below it somebody steers
const ROOM = [886, 1500]; // from the ceiling to the floor under the bar
const HIGH = { s: 2.5, x: 1800, y: -680 };
const bodyView = (t, s) => {
  const v = s2(lin(s.r('3.13') - 0.35, s.w('mind') + 0.28, t));
  const view = glideTo(LOW, HIGH, v);
  return { ...view, x: view.x + 90 * Math.sin(Math.PI * v), s: view.s * (1 + 0.03 * lin(s.a, s.r('3.13'), t) * (1 - v) + 0.03 * lin(s.r('3.13'), s.b, t) * v) };
};
const GLASSX = 760;
const BARTOP = 850;
const EAR = [1840, -754];
/** The luggage label that hangs from the disc. x, y = where it is tied on */
export function lentTag(ctx, x, y, w, swing, text, { lamp = [x - 700, y - 900] } = {}) {
  const PAPER = matter('#e6cfa6', '#fff3d2', '#8a6a86', '#ffffff');
  scaled(ctx, x, y, w / 100, (c) => {
    const near = [(lamp[0] - x) / (w / 100), (lamp[1] - y) / (w / 100)];
    form(c, capsule([0, 0], [0, 26], 0.8), '#fff0d2');
    veil(c, put([[-50, 27], [-38, 20], [38, 20], [50, 27], [50, 58], [-50, 58]], [3, 4]), '#0d0a2e', 0.5);
    part(c, [[-50, 28], [-40, 20], [40, 20], [50, 28], [50, 58], [-50, 58]], PAPER, near, { edge: 0.02 });
    form(c, oval([0, 26], 3), '#5a3f7e');
    type(c, text, 0, 50, { size: 19.5, align: 'center', color: '#2c1f55' });
  }, swing);
}
/** The glass from near by: foot at x, y, 330 high. full 0..1, tip 0..1 = something is being poured into it. Returns where the surface is */
function bigGlass(c, x, foot, { full, t, tip = 0 }) {
  const [gw, gh] = [104, 330];
  form(c, [[x - gw * 0.8, foot], [x + gw * 0.8, foot], [x + gw, foot - gh], [x - gw, foot - gh]], '#8f84d0', sh(x - gw, 0, x + gw, 0, '#ffffff', 0.35));
  const surface = foot - 22 - (gh - 22) * full;
  const wide = (y) => gw * mix(0.8, 1, (foot - y) / gh) - 9;
  const angle = tip * 0.03 * Math.sin(t * 9);
  form(c, [[x - wide(foot - 20), foot - 20], [x + wide(foot - 20), foot - 20], [x + wide(surface), surface + 60 * angle], [x - wide(surface), surface - 60 * angle]], P.g2, sh(x + gw, 0, x - gw, 0, '#fff0b0', 0.75), sh(x, foot, x, foot - 120, '#c9764a', 0.6));
  form(c, oval([x, surface - 2], wide(surface), 9 + 5 * lin(0.9, 1, full)), '#ffe9a8'); // at the end it stands a little above the brim
  for (let i = 0; i < 9; i++) {
    const y = foot - 30 - ((t * 90 + i * 71) % 300);
    if (y > surface + 8) form(c, oval([x - 60 + ((i * 47) % 120), y], 4 + (i % 3)), '#fff6d8');
  }
  form(c, [[x - gw * 0.66, foot - 30], [x - gw * 0.5, foot - 30], [x - gw * 0.66, foot - gh + 20], [x - gw * 0.86, foot - gh + 20]], '#e9e2ff');
  return surface;
}
export function bodyCan(ctx, t, s) {
  const view = bodyView(t, s);
  const full = kf(t, [[s.w('controls') - 0.1, 0.12], [s.w('job') - 0.05, 1]]);
  const tip = s2(lin(s.r('3.12') - 0.1, s.w('controls') - 0.02, t)) * (1 - s2(lin(s.w('job') - 0.16, s.w('job') + 0.16, t)));
  // what is behind him moves more slowly than he does
  through(ctx, { s: 1 + (view.s - 1) * 0.35, x: 960 + (view.x - 960) * 0.35, y: 540 + (view.y - 540) * 0.35 }, (c) => {
    backdrop(c, 'behind him', (x, y) => 0.1 + 0.6 * pool(640, 420, 620, 0.9)(x, y) + 0.35 * pool(1500, -200, 500, 0.9)(x, y), VIOLET, { over: 700 });
    for (const [x, y, r, colour] of [[210, 200, 90, '#ff9fd0'], [470, 90, 60, '#ffd9a8'], [1090, 230, 74, '#b69cff'], [1210, -190, 110, '#ffd9a8'], [900, -260, 70, '#ff9fd0'], [1420, -420, 80, '#b69cff']]) form(c, oval([x + osc(t, 8, x), y], r), null, orb(x, y, r, colour, 0.5, 1));
  });
  through(ctx, view, (c) => {
    // the glass
    const barTop = () => part(c, plank(-500, BARTOP, 3200, ROOM[0] - BARTOP), matter('#8d5a9a', '#ffd9b8', '#2c1f66', '#fff0d2'), [640, -300], { edge: 0.06 });
    barTop();
    const surface = bigGlass(c, GLASSX, BARTOP + 20, { full, t, tip });
    // he
    for (const [x, tall] of [[120, 190], [250, 200], [390, 186]]) flute(c, x, BARTOP + 4, tall, 0.8);
    const held = { to: [mix(318, 330, tip), mix(-470, -520, tip)], bend: 1, pose: 'cup', angle: mix(-0.45, 0.6, tip) };
    let mouth = null;
    const here = c.getTransform();
    const holding = (q) => scaled(q, 66, 20, 2, (b) => {
      bottle(b);
      const m = b.getTransform(); // where the mouth of the bottle is, in the picture of the bar
      const [px, py] = [m.a * 80 + m.e - here.e, m.b * 80 + m.f - here.f];
      mouth = [px / here.a, py / here.d];
    });
    robotS(c, FEET, SOLES, BIG, { who: SHELL.hall, lamp: [300, -900], flip: true, bow: 0.05, near: { ...held, inside: holding }, disc: true, mind: 1, mindLight: HUMAN });
    // under the bar, in front of his legs: her hand pushes the lever, his hand tips the bottle
    if (view.s < 1.6) {
      form(c, plank(-500, ROOM[0], 3200, 1000), '#4a2a4e', orb(1560, 1130, 760, '#c9764a', 0.85), sh(0, ROOM[0], 0, ROOM[0] + 150, '#1d1550', 0.65));
      form(c, plank(-500, ROOM[1] - 14, 3200, 500), '#7a4550', orb(1400, ROOM[1] + 60, 900, '#e0976a', 0.7, 0.2));
      halo(c, 1640, 1080, 420, LANTERN, 0.75 + 0.05 * Math.sin(t * 5), { grain: 0.4 });
      form(c, plank(1638, ROOM[0], 4, 130), '#1d1550');
      part(c, plank(1610, 1012, 60, 18, 6), TAR, [1640, 1080], { edge: 0.2 });
      form(c, plank(1614, 1030, 52, 76, 10), '#fff0c0', sh(1614, 1070, 1666, 1070, LANTERN, 0.7));
      part(c, plank(1608, 1104, 64, 16, 6), TAR, [1640, 1080], { edge: 0.2 });
      shadowPool(c, 1200, ROOM[1] - 4, 360, 22, 0.6);
      steerer(c, CAST.nightWoman, [1230, ROOM[1], 700], -1, { near: tip, far: 0.35 + 0.1 * Math.sin(t * 1.7), t, lamp: [1640, 1080] });
      barTop();
      form(c, plank(-500, ROOM[0] - 4, 3200, 9), P.g1);
    }
    const [begun, ended] = [lin(s.w('controls') - 0.16, s.w('controls') - 0.02, t), lin(s.w('job') - 0.12, s.w('job') + 0.02, t)]; // it runs down first, and its end runs down last
    if (begun > 0 && ended < 1 && mouth) {
      const pourX = Math.min(GLASSX + 60, mouth[0] - 14);
      c.save();
      c.beginPath();
      c.rect(-400, mix(mouth[1] - 20, surface, ended), 3000, mix(0, surface - mouth[1] + 30, begun) - mix(0, surface - mouth[1] + 20, ended));
      c.clip();
      part(c, even([[mouth[0], mouth[1] - 8, 1], [mix(mouth[0], pourX, 0.7) - 8, mouth[1] + 30], [pourX - 8, surface - 60], [pourX - 7, surface, 1], [pourX + 9, surface, 1], [pourX + 10, surface - 70], [mix(mouth[0], pourX, 0.5) + 12, mouth[1] + 40], [mouth[0] + 6, mouth[1] + 12, 1]], 60, 0.5), matter(P.g2, '#fff0b0', '#c9764a', '#ffffff'), [300, -400], { edge: 0.1 });
      c.restore();
    }
    if (view.s > 1.15) headClose(c, t, s);
  });
  const done = at(t, s.w('job') - 0.06, 0.26, s2) * (1 - s2(lin(s.r('3.13') - 0.4, s.r('3.13') - 0.05, t)));
  if (done > 0) {
    const w = 104;
    type(ctx, 'BODY', 92, 210, { size: 170, color: '#fff0cf', a: done });
    ctx.save();
    ctx.globalAlpha *= done;
    scaled(ctx, 540, 156, 1, (c) => {
      const grow = lin(s.w('job') + 0.02, s.w('job') + 0.24, t);
      form(c, [[-w * 0.5, 0], [-w * 0.36, -w * 0.16], [-w * 0.1, w * 0.12], [w * mix(-0.1, 0.56, grow), w * mix(0.12, -0.66, grow)], [w * mix(-0.1, 0.72, grow), w * mix(0.16, -0.52, grow)], [-w * 0.1, w * 0.46]], P.g1);
    });
    ctx.restore();
  }
}
/** The head large, with everything one sees from near by */
function headClose(c, t, s) {
  const on = s2(lin(s.w('mind') - 0.25, s.w('mind') + 0.1, t));
  scaled(c, 0, 0, 1, () => {
    c.save();
    const turned = put([[14, -450]], [-4, -452], 0.05)[0]; // the body leans a little
    const place = spotOf([turned[0], turned[1]], FEET, SOLES, BIG / 1000, 0, true);
    c.translate(...place);
    c.scale(-1, 1);
    head(c, 0, 0, 0.92 * (BIG / 1000), { who: SHELL.hall, lamp: [1500, -300], turn: 1, angle: 0.05, mind: on * (0.94 + 0.06 * Math.sin(t * 6)), mindLight: HUMAN, detail: 1 });
    c.restore();
  });
  const come = lin(s.w('borrowed') - 0.42, s.w('borrowed') - 0.16, t);
  if (come > 0) lentTag(c, EAR[0] + 4, EAR[1] + 74, 236 * mix(0.12, 1, s2(come)), 0.05 + 0.34 * ring(t - s.w('borrowed') + 0.36, 1.1, 1.9), 'BORROWED', { lamp: [EAR[0] - 200, EAR[1] - 900] });
}
/** 3.11 to 3.12: into the glass that the right one is filling. In its light stands the next picture, and it is the same glass on the same bar */
const toHisHand = (next) => ({
  k: 'fn', lead: 0.45, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    const [from, to] = [barView(t, s), bodyView(t, next.s)];
    const own = 165; // half as high as the glass of 3.12
    flight(ctx, u, before, after, {
      a: [W / 2 + (TWO[1] - 178 - from.x) * from.s, H / 2 + (TOP - 39.3 - from.y) * from.s, 44.7 * from.s], // so that the edge of the bar runs through at the same height
      b: [W / 2 + (GLASSX - to.x) * to.s, H / 2 + (BARTOP + 20 - own - to.y) * to.s, own * to.s], m: [940, 520, 600], // so large that the bar and the robot are out of sight while it opens
      edge: (r) => [[-0.5 * r, r], [0.5 * r, r], [0.63 * r, -r], [-0.63 * r, -r]],
      carrier(c, [x, y, r], v) { // the glass, half full while it is his, nearly empty where the next one begins to pour
        const on = s2(lin(0.04, 0.2, v)) * (1 - s2(lin(0.8, 1, v)));
        if (on <= 0) return;
        c.save();
        c.globalAlpha *= on;
        const k = r / own;
        c.translate(x, y);
        c.scale(k, k);
        bigGlass(c, 0, own, { full: mix(0.8, 0.12, s2(lin(0.3, 0.85, v))), t, tip: 0 });
        c.restore();
      },
    });
  },
});
/** Where the warm disc is at the end of 3.13 */
export const warmDisc = (t, s) => {
  const view = bodyView(t, s);
  return [W / 2 + (EAR[0] - view.x) * view.s, H / 2 + (EAR[1] - view.y) * view.s, 96 * view.s];
};

export const partyShots = (onwards) => [
  { id: '3.05', draw: lift, out: calm(intoTheFeed, 1) },
  { id: '3.06', draw: feed, out: calm(outOfTheFeed, 1), fast: (s) => [[s.a - 0.5, lands(s)[2] + 0.3]] },
  { id: '3.07', draw: bowed, out: calm(sameShoes) },
  { id: '3.09', draw: party, out: settled('party', party, calm(toHisHand, 1)) },
  { id: '3.12', draw: bodyCan, out: calm(onwards, 1) },
];
