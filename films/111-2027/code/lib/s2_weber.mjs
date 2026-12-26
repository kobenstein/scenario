// 2.11, 2.13 and 2.14 · His hospital in the evening. Dr. Weber sits down before a film camera, and its finder covers his head, until the real man is in it (clip C2).
// Then the chair is empty and the light in the finder goes out. Its dark glass is the window he stands at, and in the window he wears a hospital gown.
import {
  canvas, circlePts, clamp, form, glide, H, halo, limb, lin, memo, mix, mixHex, orb, rgba, s2, scaled, sh, W, words,
} from '../../../../bausatz/index.mjs';
import { mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { eye } from './eye.mjs';
import { smooth, through, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { sunBehindTheBulb } from './s2_bulbs.mjs';
import { patient, whiteCoatFront, whiteCoatSide, widthAt } from './s2_front.mjs';
import { sunDisc } from './s2_row.mjs';
import { whiteCoat } from './s2_whitecoat.mjs';
import { clipped, longShadow } from './s3_teile.mjs';
import { box, onFace } from './solid.mjs';

/** The corridor in metres: x across, y up, z towards its far end. The film camera stands at [0, 0, 0] and looks along z. */
const HALL = { half: 1.7, high: 2.85, far: 13 };
const GLOBE = { at: [0, 1.94, 0], r: 0.165 };
/** The picture of the finder: its middle, and how wide it is. It is 16:9 and looks towards us. */
const FINDER = { at: [-0.31, 1.4, -0.14], wide: 0.3 };
const TALL16 = 9 / 16;
const SEAT = [-0.16, 1.5]; // where he stands and sits, [x, z]
const TALL = 1.8;

/** When what happens in these three rows. walk = [time, metres on his way] */
export function weberPlan(s) {
  const [film, heard, glass] = [timesOf(s, '2.11', '2.12'), timesOf(s, '2.13', '2.14'), timesOf(s, '2.14', '2.15')];
  const [studies, hospital, waiting] = [film.w('studies'), film.w('hospital'), film.w('waiting')];
  return {
    a: film.a, weber: film.w('Weber'), jeffrey: film.w('Jeffrey'), led: film.w('led'), one: film.w('one'), studies, tie: [studies + 1.1, studies + 1.52, hospital - 0.38, hospital + 0.02], b: film.b,
    walk: [[film.a + 0.42, 0], [film.a + 1.7, 1.5], [studies + 1, 2.86]], go: [studies + 0.94, hospital - 0.06], turn: [hospital - 0.08, hospital + 0.58], sit: [hospital + 0.48, hospital + 1.14], near: [waiting - 0.3, film.b + 0.7], live: film.w('told'),
    heard: heard.a, out: heard.w('hear'), dark: heard.b,
    glass: glass.a, lift: [glass.a + 0.2, glass.w('cancer') - 0.04], touch: glass.w('cancer') - 0.02, lower: [glass.b - 0.66, glass.b - 0.2], end: glass.b,
  };
}

// ── the lens ──────────────────────────────────────────────────

/** Looks along the corridor. share 0..1 = how far the picture is shifted until the finder stands at `at` on the screen; without any turn of the lens the finder stays a true rectangle */
function lens(from, yaw, at, share = 1) {
  const plain = eye({ at: from, yaw });
  const [x, y] = plain(FINDER.at);
  return eye({ at: from, yaw, cx: W / 2 + share * (at[0] - x), cy: H / 2 + share * (at[1] - y) });
}
/** Where we have to stand, `away` metres behind the finder, so that it covers his head. sit 0..1 = he stands or sits */
function behindTheFinder(sit, away) {
  const head = [SEAT[0], mix(0.922, 0.708, sit) * TALL, SEAT[1] + 0.1 * sit];
  const u = away / (head[2] - FINDER.at[2]);
  return FINDER.at.map((value, i) => value + (value - head[i]) * u);
}
/** 2.11: beside the tripod, then round it to the finder */
function filming(t, p) {
  const start = glide(t, [[p.a - 0.6, [-1.42, 1.45, -3.05]], [p.go[0], [-1.3, 1.43, -2.74]]]);
  const u = smooth(...p.go, t);
  const near = smooth(...p.near, t);
  const goal = behindTheFinder(smooth(...p.sit, t), mix(1.5, 0.95, near));
  return lens(start.map((value, i) => mix(value, goal[i], u)), mix(0.307, 0, u), [960, mix(530, 540, near)], u);
}
/** 2.13: back from the finder and a little to the side, so that we see the empty chair */
function leaving(t, p) {
  const u = smooth(p.heard - 0.86, p.heard + 0.56, t);
  const drift = 0.14 * smooth(p.heard + 0.2, p.dark + 0.6, t);
  const from = behindTheFinder(1, 0.95);
  const goal = [-1.16 - drift, 1.45, -1.86 - drift];
  return lens(from.map((value, i) => mix(value, goal[i], u)), 0, [mix(960, 1030, u), mix(540, 455, u)]);
}
/** The finder on the screen: middle, width, height */
function finderOnScreen(see) {
  const [x, y, k] = see(FINDER.at);
  return { x, y, w: FINDER.wide * k, h: FINDER.wide * TALL16 * k };
}

// ── the corridor ──────────────────────────────────────────────

/** The light of the globe on a wall: a soft round shine as one step of form(). a 0..1 */
const shine = (x, y, r, a, colour = '#e8956f') => (c) => halo(c, x, y, r, colour, a, { grain: 0.12, op: 'source-over' });
const DOORS = [[-1, 2.7], [-1, 6.4], [-1, 10], [1, 1.1], [1, 4.8], [1, 8.6]];
/** The corridor at night. lamp 0..1 = the light of the globe, dusk 0..1 = the last light in the window at its far end */
function hall(ctx, see, { lamp, dusk = 1 }) {
  const near = see.at[2] + 0.32;
  const { half, high, far } = HALL;
  const quad = (...points) => points.map((point) => see(point).slice(0, 2));
  const on = Math.round(16 * lamp) / 16;
  form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), '#171050');

  const [cx, cy, ck] = see([0, high, 0.1]);
  form(ctx, quad([-half, high, near], [half, high, near], [half, high, far], [-half, high, far]), '#2c2372', shine(cx, cy, 2.6 * ck, 0.75 * on), sh(0, see([0, high, far])[1], 0, see([0, high, 2.5])[1], '#171050', 0.8));
  for (const z of [2.6, 5.4, 8.2, 11]) form(ctx, quad([-0.42, high - 0.01, z], [0.42, high - 0.01, z], [0.42, high - 0.01, z + 0.36], [-0.42, high - 0.01, z + 0.36]), '#4a4099');

  const [fx, fy, fk] = see([0, 0, 0.5]);
  const floor = quad([-half, 0, near], [half, 0, near], [half, 0, far], [-half, 0, far]);
  form(ctx, floor, '#241b68', sh(0, see([0, 0, far])[1], 0, see([0, 0, 3])[1], '#171050', 0.8));
  halo(ctx, fx, fy, 2.5 * fk, '#e8805a', 0.62 * on, { flat: 0.34, grain: 0.7 });
  halo(ctx, fx, fy, 1.2 * fk, '#ffb350', 0.4 * on, { flat: 0.3, grain: 0.4 });

  const end = quad([-half, high, far], [half, high, far], [half, 0, far], [-half, 0, far]);
  form(ctx, end, '#251c6a');
  const pane = quad([-0.95, 2.35, far], [0.95, 2.35, far], [0.95, 0.85, far], [-0.95, 0.85, far]);
  const evening = mixHex('#1a1558', '#8577cc', Math.round(12 * dusk) / 12);
  form(ctx, pane, evening, sh(0, pane[2][1], 0, mix(pane[2][1], pane[0][1], 0.8), '#f0a078', 0.9 * dusk));
  form(ctx, (c) => { for (const x of [-0.95, 0, 0.95]) c.rect(see([x, 0, far])[0] - 2, pane[0][1], 4, pane[2][1] - pane[0][1]); }, '#1b1458');
  const [ex, ey, ek] = see([0, 0, far - 1.4]);
  halo(ctx, ex, ey, 1.7 * ek, '#b58ad0', 0.7 * dusk, { flat: 0.4, grain: 0.2 });

  for (const side of [-1, 1]) {
    const x = side * half;
    const wall = quad([x, high, near], [x, high, far], [x, 0, far], [x, 0, near]);
    const [wx, wy, wk] = see([x, 1.85, 0.35]);
    const [deepX, midX] = [see([x, 1, far])[0], see([x, 1, 4])[0]];
    const edge = side < 0 ? [-60, 340] : [W + 60, W - 340];
    const bright = side < 0 ? 0.62 : 1; // the left wall stays darker, words stand before it
    const light = (much) => [shine(wx, wy, 2.9 * wk, much * bright * on), sh(deepX, 0, midX, 0, '#1a1355', 0.85), sh(edge[0], 0, edge[1], 0, '#171050', side < 0 ? 0.95 : 0.8)];
    form(ctx, wall, '#463c98', ...light(0.8));
    form(ctx, quad([x, 0.96, near], [x, 0.96, far], [x, 0, far], [x, 0, near]), '#372d86', ...light(0.5));
    for (const [where, z] of DOORS) {
      if (where !== side || z < near + 0.1) continue;
      const wide = 1.06;
      form(ctx, quad([x, 2.19, z - 0.09], [x, 2.19, z + wide + 0.09], [x, 0, z + wide + 0.09], [x, 0, z - 0.09]), '#7166c4', ...light(0.6));
      form(ctx, quad([x, 2.1, z], [x, 2.1, z + wide], [x, 0, z + wide], [x, 0, z]), '#352b84', ...light(0.4));
      const round = (r) => Array.from({ length: 40 }, (_, i) => see([x, 1.52 + r * Math.sin(i * 0.157), z + wide / 2 + r * Math.cos(i * 0.157)]).slice(0, 2));
      form(ctx, round(0.23), '#8a7fd6');
      form(ctx, round(0.18), '#131048', sh(0, see([x, 1.35, z])[1], 0, see([x, 1.7, z])[1], '#3a3a9c', 0.6));
      const [hx, hy, hk] = see([x, 1.02, z + 0.12]);
      form(ctx, circlePts(hx, hy, 0.035 * hk, 18), '#c9c0f4');
    }
    form(ctx, quad([x, 1, near], [x, 1, far], [x, 0.9, far], [x, 0.9, near]), '#8d82d8', ...light(0.8));
    form(ctx, quad([x, 0.885, near], [x, 0.885, far], [x, 0.862, far], [x, 0.862, near]), '#4fd0ea', sh(deepX, 0, midX, 0, '#1f6f9a', 0.7)); // the thin night light under the handrail
    form(ctx, quad([x, 0.862, near], [x, 0.862, far], [x, 0.6, far], [x, 0.6, near]), null, sh(0, see([x, 0.862, 2])[1], 0, see([x, 0.66, 2])[1], '#37bde0', 0.16));
    form(ctx, quad([x, 0.13, near], [x, 0.13, far], [x, 0, far], [x, 0, near]), '#1b1458');
  }
}

/** The round lamp of frosted glass over the film camera */
function globe(ctx, x, y, r, lamp) {
  const on = Math.round(16 * lamp) / 16;
  halo(ctx, x, y, 7 * r, '#e8805a', 0.55 * lamp, { grain: 0.3 });
  halo(ctx, x, y, 2.9 * r, '#ffb350', 0.7 * lamp, { grain: 0.2 });
  form(ctx, circlePts(x, y, r, 72), mixHex('#3d348c', '#ffe3a8', on), orb(x - 0.12 * r, y - 0.1 * r, 1.02 * r, '#fffbe8', 0.95 * on), sh(x + 0.8 * r, y + r, x + 0.1 * r, y, mixHex('#1a1454', '#f0a45e', on), 0.55), sh(x - 1.05 * r, y - r, x - 0.4 * r, y - 0.3 * r, '#a79cf0', 0.7 * (1 - on)));
}

/** Film camera, tripod and lamp. lamp 0..1, picture(c) = what the finder shows, in centimetres, 30 wide and 16.875 high */
function rig(ctx, see, t, { lamp, picture }) {
  const to = ([o, u, r]) => see([r, u, -o]);
  const from = [-see.at[2], see.at[1], see.at[0]];
  const on = Math.round(16 * lamp) / 16;
  const flat = (point) => see(point).slice(0, 2);
  const warm = mixHex('#8f86dc', '#ffd9a4', on);
  const solid = (size, base, bright = 1) => {
    const above = (points) => sh(0, Math.min(points[0][1], points[1][1]) - 4, 0, mix(points[0][1], points[2][1], 0.55), warm, (0.25 + 0.6 * on) * bright);
    box(ctx, to, from, size, { out: [base, above], back: base, right: [mixHex(base, '#0d0a34', 0.4), above], left: [mixHex(base, '#0d0a34', 0.3), above], top: [mixHex(base, warm, 0.25 + 0.55 * on)], bottom: '#0f0b38' });
  };
  // tripod
  for (const angle of [90, 212, 328]) {
    const [c, n] = [Math.cos((angle * Math.PI) / 180), Math.sin((angle * Math.PI) / 180)];
    const [a, m, f] = [[0.05 * c, 1.26, 0.05 * n], [0.32 * c, 0.62, 0.32 * n], [0.58 * c, 0.01, 0.58 * n]];
    const k = see(m)[2];
    const [[ax], [mx, my], [px, py]] = [flat(a), flat(m), flat(f)];
    form(ctx, limb([flat(m), flat(f)], [0.013 * k, 0.012 * k]), '#8a80d2', sh(px + 0.02 * k, py, px - 0.01 * k, py, '#2a2270', 0.8));
    form(ctx, limb([flat(a), flat(m)], [0.03 * k, 0.024 * k]), '#2a2170', sh(mx - 0.05 * k, 0, mx, 0, warm, 0.5 + 0.3 * on), sh(ax + 0.06 * k, 0, ax, 0, '#120d3e', 0.7));
    form(ctx, circlePts(mx, my, 0.034 * k, 20), '#1a1454', sh(mx - 0.04 * k, my - 0.04 * k, mx, my, warm, 0.6));
    form(ctx, limb([flat([0, 0.72, 0]), flat(m)], [0.007 * k, 0.007 * k]), '#4a4099');
  }
  const [, , k] = see([0, 1.2, 0]);
  form(ctx, limb([flat([0, 1.3, 0]), flat([0, 0.66, 0])], [0.022 * k, 0.018 * k]), '#1f1860', sh(flat([0, 1, 0])[0] - 0.03 * k, 0, flat([0, 1, 0])[0], 0, warm, 0.5));
  // lens, body, handle, lamp
  solid([[-0.52, -0.42], [1.33, 1.57], [-0.13, 0.13]], '#1f1860');
  solid([[-0.42, -0.24], [1.37, 1.53], [-0.07, 0.07]], '#2d2578');
  form(ctx, limb([flat([0, 1.55, 0]), flat([0, 1.8, 0])], [0.012 * k, 0.012 * k]), '#9a90e4');
  solid([[-0.07, 0.07], [1.24, 1.34], [-0.07, 0.07]], '#1a1454');
  form(ctx, limb([flat([0.05, 1.29, -0.05]), flat([0.2, 1.16, -0.38]), flat([0.25, 1.12, -0.5])], [0.012 * k, 0.013 * k, 0.021 * k]), '#2a2170', sh(0, flat([0.2, 1.21, -0.4])[1], 0, flat([0.2, 1.13, -0.4])[1], warm, 0.6));
  solid([[-0.24, 0.2], [1.34, 1.56], [-0.09, 0.09]], '#2f277c');
  onFace(ctx, to, [0.201, 1.56, -0.09], (c) => { // its back: battery, sockets, small lights
    form(c, (q) => q.roundRect(2, 9, 14, 11, 1), '#1b1458', sh(0, 8.6, 0, 11, warm, 0.5));
    for (let i = 0; i < 4; i++) form(c, circlePts(4 + 2.6 * i, 17.6, 0.55, 14), i < 3 ? '#5fe0f4' : '#2f4f86');
    form(c, circlePts(4.4, 4.6, 1.9, 24), '#1b1458', sh(2, 2, 4.6, 4.8, warm, 0.6));
    form(c, circlePts(4.4, 4.6, 0.9, 20), '#0f0b38');
    form(c, circlePts(9.4, 4.6, 1.5, 24), '#1b1458', sh(7.6, 2.6, 9.6, 4.8, warm, 0.6));
    form(c, (q) => q.roundRect(12.2, 3.2, 3.6, 2.8, 0.5), '#ffb350', sh(16, 6.4, 13, 4, '#a8602a', 0.6));
  });
  form(ctx, limb([flat([0, 1.55, 0.14]), flat([0, 1.66, 0.12]), flat([0, 1.66, -0.13]), flat([0, 1.55, -0.16])], [0.012 * k, 0.015 * k, 0.015 * k, 0.012 * k]), '#3a3190', sh(0, flat([0, 1.69, 0])[1], 0, flat([0, 1.63, 0])[1], warm, 0.8));
  globe(ctx, ...see(GLOBE.at).slice(0, 2), GLOBE.r * see(GLOBE.at)[2], lamp);
  // the finder on its arm
  const [half, tall] = [FINDER.wide / 2, (FINDER.wide * TALL16) / 2];
  const [fx, fy, fz] = FINDER.at;
  form(ctx, limb([flat([-0.09, 1.46, -0.04]), flat([-0.14, 1.45, -0.1]), flat([fx + half, fy + 0.02, fz + 0.02])], [0.014 * k, 0.017 * k, 0.014 * k]), '#4a4099', sh(0, flat([-0.12, 1.49, -0.08])[1], 0, flat([-0.12, 1.44, -0.08])[1], warm, 0.7));
  solid([[-fz - 0.045, -fz - 0.001], [fy - tall - 0.014, fy + tall + 0.014], [fx - half - 0.014, fx + half + 0.014]], '#1d1660', 0.7);
  onFace(ctx, to, [-fz, fy + tall, fx - half], (c) => {
    form(c, (q) => q.rect(0, 0, 30, 30 * TALL16), '#0d1040');
    clipped(c, (q) => q.rect(0, 0, 30, 30 * TALL16), picture);
  });
}

/** The chair he sits on, it faces the film camera */
function chair(ctx, see, lamp) {
  const to = ([o, u, r]) => see([r, u, -o]);
  const from = [-see.at[2], see.at[1], see.at[0]];
  const on = Math.round(16 * lamp) / 16;
  const flat = (point) => see(point).slice(0, 2);
  const [base, warm, dark] = [mixHex('#51479f', '#8e80d0', on), mixHex('#a99ff0', '#ffe0b4', on), '#241b66'];
  const [x0, x1, z0, z1] = [SEAT[0] - 0.22, SEAT[0] + 0.22, SEAT[1] + 0.06, SEAT[1] + 0.48];
  const k = see([SEAT[0], 0.45, z0])[2];
  const leg = (x, z, top) => form(ctx, limb([flat([x, top, z]), flat([x, 0, z + (z > z0 ? 0.05 : -0.03)])], [0.017 * k, 0.014 * k]), mixHex(base, dark, 0.45), sh(flat([x, 0, z])[0] - 0.02 * k, 0, flat([x, 0, z])[0] + 0.004 * k, 0, warm, 0.45));
  leg(x0 + 0.03, z1, 0.94);
  leg(x1 - 0.03, z1, 0.94);
  const lit = (points) => sh(0, points[0][1] - 3, 0, mix(points[0][1], points[2][1], 0.9), warm, 0.35 + 0.5 * on);
  box(ctx, to, from, [[-z1 - 0.02, -z1 + 0.01], [0.62, 0.95], [x0, x1]], { out: [base, lit], top: warm, right: dark, left: dark });
  leg(x0 + 0.03, z0, 0.45);
  leg(x1 - 0.03, z0, 0.45);
  box(ctx, to, from, [[-z1, -z0], [0.43, 0.475], [x0 - 0.01, x1 + 0.01]], { out: [mixHex(base, dark, 0.3), lit], top: [mixHex(base, warm, 0.3 + 0.3 * on)], right: dark, left: dark, bottom: dark });
}

// ── what the finder shows ─────────────────────────────────────

/** The corridor and the man, quite out of focus, in centimetres on the finder. seen 0..1 = he sits before the lens */
function outOfFocus(c, t, seen) {
  const blot = (x, y, r, colour, a, tall = 1) => halo(c, x, y, r, colour, a, { grain: 0, op: 'source-over', flat: tall });
  form(c, (q) => q.rect(-1, -1, 32, 19), '#6257a8');
  blot(27, 7, 17, '#dfe8ff', 1);
  blot(20, 5, 8, '#f6f9ff', 0.8);
  blot(1, 3, 9, '#3a2f86', 0.8);
  blot(9.4, 19 + 4 * (1 - seen), 13, '#e8c4c8', seen, 1.05);
  blot(9 + 0.2 * Math.sin(1.1 * t), 6.4 + 4 * (1 - seen), 6, '#d9937c', 0.95 * seen, 1.15);
}
/** Thin lines in the finder: four corners and a cross */
function marks(c, a) {
  if (a <= 0) return;
  const line = (points) => form(c, limb(points, [0.14, 0.14], 6), rgba('#fffaf0', 0.85 * a));
  for (const [x, y, sx, sy] of [[2, 1.8, 1, 1], [28, 1.8, -1, 1], [2, 15, 1, -1], [28, 15, -1, -1]]) {
    line([[x, y], [x + 2.6 * sx, y]]);
    line([[x, y], [x, y + 2 * sy]]);
  }
  line([[14.2, 8.4], [15.8, 8.4]]);
  line([[15, 7.6], [15, 9.2]]);
}
/** A white screen that still shines although nobody is in it any more: on 0..1 */
function empty(c, on) {
  const n = Math.round(16 * on) / 16;
  form(c, (q) => q.rect(-1, -1, 32, 19), mixHex('#0c1042', '#d5d0ff', n), sh(0, 19, 0, 2, mixHex('#0c1042', '#ffe2c4', n), 0.8 * n), sh(32, -2, 14, 8, '#ffffff', 0.7 * n));
  for (const [x, w] of [[6, 2.6], [10.4, 0.9]]) form(c, [[x + 4, -1], [x + 4 + w, -1], [x - 3 + w, 18], [x - 3, 18]], rgba('#aab6ff', 0.16 * (1 - on)));
}

// ── 2.11 ──────────────────────────────────────────────────────

/** His way from the right edge of the picture round the tripod to the chair */
function walking(t, p) {
  const long = p.walk.at(-1)[1];
  const way = glide(t, p.walk);
  const u = way / long;
  const [a, b, c] = [[1.5, -0.8], [0.95, 0.95], SEAT];
  const at = [0, 1].map((i) => (1 - u) ** 2 * a[i] + 2 * u * (1 - u) * b[i] + u * u * c[i]);
  return { at, ph: way / 1.08, amp: 1 - smooth(p.walk.at(-1)[0] - 0.4, p.walk.at(-1)[0], t) };
}
/** The colours of his coat: n 0..1 = the light of the globe falls on it */
const inTheLight = (look, u) => {
  const n = Math.round(12 * clamp(u)) / 12;
  return { ...look, coat: [mixHex('#4a408f', '#d9cfec', n), mixHex('#ffb878', '#fff6e2', n), mixHex('#231a62', '#7d70bf', n)], skin: [mixHex('#6d4660', '#d69a78', n), '#ffd9b0', mixHex('#3c2450', '#8a5560', n)], hair: mixHex('#55508f', '#b9bcdc', n), legs: ['#1c1758', '#a99ff0', '#0f0b38'] };
};

/** One of his arms seen from behind. tie 0..1 = his hand is at his bow tie, before him: on its way there and back it goes round outside his body */
function atHisTie(side, tie) {
  if (tie <= 0.02) return 'down';
  const round = (from, over, to) => [0, 1].map((i) => (i ? 1 : side) * ((1 - tie) ** 2 * from[i] + 2 * tie * (1 - tie) * over[i] + tie ** 2 * to[i]));
  return {
    palm: round([137, -444], [262, -600], [40, -792]), elbow: round([140, -606], [214, -640], [212, -690]), far: tie > 0.5 && 'below',
    how: { pose: mixPose(POSE.relaxed, POSE.pinch, tie), side: side < 0 ? 'left' : 'right', yaw: 170, pitch: 0, roll: side * mix(170, 60, tie) },
  };
}

function drWeber(ctx, see, t, p) {
  const { at: [x, z], ph, amp } = walking(t, p);
  const sit = smooth(...p.sit, t);
  const [sx, sy, k] = see([x, 0, z + 0.06 * sit]);
  const h = TALL * k;
  const look = inTheLight(CAST.weber, smooth(-0.7, 0.7, z));
  const angle = Math.PI * smooth(...p.turn, t);
  const tie = smooth(p.tie[0], p.tie[1], t) * (1 - smooth(p.tie[2], p.tie[3], t)); // both hands at his bow tie, we see the elbows
  const [left, right] = [atHisTie(-1, tie), atHisTie(1, tie)];
  const shadow = 0.36 * smooth(0.2, 0.9, z) * (1 - smooth(p.turn[0], p.turn[1], t));
  if (shadow > 0) {
    const [tx, ty] = see([x * 1.9 - 0.05, 0, z + 2.4]);
    longShadow(ctx, [sx, sy], [tx, ty], h, (c, flat) => whiteCoat(c, 0, 0, 1000, { t, look: flat, ph, amp, left, right }), { colour: '#0c0836', a: shadow, wide: 1.3 });
  }
  if (angle < Math.PI / 3) {
    ctx.save();
    ctx.translate(sx, 0);
    ctx.scale(widthAt(angle), 1);
    whiteCoat(ctx, 0, sy, h, { t, look, l: 1, r: 0.5, shade: 0.6, ph, amp, turn: -0.25 * (1 - amp), left, right, round: angle });
    ctx.restore();
    return;
  }
  const round = smooth(Math.PI / 3, 0.8 * Math.PI, angle); // while he turns, the light goes round him from his back to his other side
  const body = { t, look, l: mix(1, 0.5, round), r: mix(0.5, 1, round), shade: mix(0.6, 0.55, round) };
  if (angle < Math.PI / 2) whiteCoatSide(ctx, sx, sy, h, { ...body, angle });
  else whiteCoatFront(ctx, sx, sy, h, { ...body, sit, angle: Math.PI - angle });
}

/** 2.11. live = false: the finder is left dark, somebody else draws into it */
export function filmPicture(ctx, t, s) {
  const p = weberPlan(s);
  const see = filming(t, p);
  hall(ctx, see, { lamp: 1 });
  chair(ctx, see, 1);
  const near = walking(t, p).at[1] < 0;
  if (!near) drWeber(ctx, see, t, p);
  rig(ctx, see, t, { lamp: 1, picture: (c) => { outOfFocus(c, t, smooth(p.turn[0], p.sit[1], t)); marks(c, smooth(p.live, p.live + 0.3, t)); } });
  if (near) drWeber(ctx, see, t, p);
  const a = 1 - smooth(p.go[0] + 0.05, p.go[0] + 0.5, t);
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  words(ctx, t, [{ w: 'DR.', t: p.a + 0.16 }, { w: 'JEFFREY', t: p.jeffrey }, { w: 'WEBER', t: p.weber }], 108, 232, { size: 124, lead: 0 });
  words(ctx, t, [{ w: 'LED', t: p.led }, { w: 'ONE', t: p.one }, { w: 'OF', t: p.one + 0.22 }, { w: 'THE', t: p.studies - 0.08 }, { w: 'STUDIES', t: p.studies }], 112, 322, { size: 70, lead: 0 });
  ctx.restore();
}

/** Where the lamp stands on the screen at time t of 2.11 */
function lampOnScreen(t, s) {
  const [x, y, k] = filming(t, weberPlan(s))(GLOBE.at);
  return { x, y, r: GLOBE.r * k };
}

/** 2.10 → 2.11: the low sun behind his bulb goes on shining while the field goes dark, and it is the round lamp over a film camera */
export const sunIsTheLamp = {
  k: 'fn',
  lead: 0.36,
  dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [sun, lamp] = [sunBehindTheBulb(t, s), lampOnScreen(t, s)];
    const share = smooth(0.08, 0.8, u);
    const now = { x: mix(sun.x, lamp.x, share), y: mix(sun.y, lamp.y, share), r: mix(sun.r, lamp.r, share) };
    (u < 0.5 ? before : after)(ctx);
    form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), rgba('#150e44', u < 0.5 ? smooth(0.02, 0.46, u) : 1 - smooth(0.54, 1, u)));
    const there = smooth(0.02, 0.24, u) * (1 - smooth(0.9, 1, u));
    ctx.save();
    ctx.globalAlpha *= there * (1 - smooth(0.4, 0.8, u));
    halo(ctx, now.x, now.y, 5 * now.r, '#e8805a', 0.7, { grain: 0.3 });
    sunDisc(ctx, now.x, now.y, now.r, 1, 0.2);
    ctx.restore();
    ctx.save();
    ctx.globalAlpha *= there * smooth(0.36, 0.8, u);
    globe(ctx, now.x, now.y, now.r, 1);
    ctx.restore();
    return undefined;
  },
};

// ── the real film ─────────────────────────────────────────────

const copies = () => memo('the real film out of focus', () => [[160, 90], [48, 27], [18, 10]].map(([w, h]) => {
  const [picture, c] = canvas(w, h);
  c.imageSmoothingQuality = 'high';
  return { picture, c, w, h };
}));
/** The real picture with less focus: soft 0..1, drawn over the full screen */
function focused(ctx, clip, soft) {
  clip(ctx);
  if (soft <= 0.01) return;
  const [first, second, third] = copies();
  first.c.reset();
  first.c.save();
  first.c.scale(first.w / W, first.h / H);
  clip(first.c);
  first.c.restore();
  let last = first;
  for (const next of [second, third]) {
    next.c.reset();
    next.c.drawImage(last.picture, 0, 0, next.w, next.h);
    last = next;
  }
  ctx.save();
  ctx.imageSmoothingQuality = 'high';
  for (const [{ picture, w, h }, a] of [[first, lin(0, 0.2, soft)], [second, lin(0.15, 0.5, soft)], [third, lin(0.45, 0.9, soft)]]) {
    if (a <= 0) continue;
    ctx.globalAlpha = a * ctx.globalAlpha;
    ctx.drawImage(picture, 0.5, 0.5, w - 1, h - 1, 0, 0, W, H);
  }
  ctx.restore();
}

/**
 * The real picture in the finder. near 0 = as small as the finder … 1 = it fills the screen, and `outside` came along as if we had bent down to it
 * shown 0..1 = the picture, edge 0..1 = a bright rim around it, soft 0..1 = out of focus
 */
function filmInTheFinder(ctx, near, finder, outside, clip, { shown, edge, soft = 0 }) {
  const grow = (from, to) => Math.exp(mix(Math.log(from), Math.log(to), near));
  const [x, y] = [mix(finder.x, W / 2, near), mix(finder.y, H / 2, near)];
  const [w, h] = [grow(finder.w, W), grow(finder.h, H)];
  through(ctx, { x: finder.x, y: finder.y, r: finder.w / 2 }, { x, y, r: w / 2 }, outside);
  if (shown <= 0) return;
  const frame = (more) => (c) => c.roundRect(x - w / 2 - more, y - h / 2 - more, w + 2 * more, h + 2 * more, 0.023 * w * (1 - near));
  ctx.save();
  ctx.globalAlpha *= shown;
  clipped(ctx, frame(0), (c) => {
    c.translate(x, y);
    c.scale(w / W, h / H);
    c.translate(-W / 2, -H / 2);
    focused(c, clip, soft);
  });
  ctx.restore();
  if (edge <= 0) return;
  ctx.save();
  ctx.lineWidth = 5;
  ctx.strokeStyle = rgba('#f4efff', 0.75 * edge * shown);
  ctx.beginPath();
  frame(1)(ctx);
  ctx.stroke();
  ctx.restore();
}

/** 2.11 → C2: the finder comes into focus, the real Dr. Weber is in it, and his picture opens to the full screen */
export const finderOpens = {
  k: 'fn',
  lead: 1.32,
  dur: 1.77, // ends between two frames of the real film
  fn(ctx, u, before, clip, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return clip(ctx);
    const finder = finderOnScreen(filming(t, weberPlan(s)));
    return filmInTheFinder(ctx, s2(lin(0.48, 1, u)), finder, before, clip, { shown: lin(0, 0.2, u), edge: lin(0.46, 0.6, u) * (1 - lin(0.75, 0.98, u)), soft: 1 - lin(0.2, 0.52, u) });
  },
};
/** C2 → 2.13: it closes into the finder again, and then there is only light in it, nobody any more */
export const finderCloses = {
  k: 'fn',
  lead: 0.12,
  dur: 1.2, // over before the frames of the real film are
  fn(ctx, u, clip, after, t, s) {
    if (u === 0) return clip(ctx);
    if (u >= 1) return after(ctx);
    const finder = finderOnScreen(leaving(t, weberPlan(s)));
    return filmInTheFinder(ctx, 1 - s2(lin(0, 0.62, u)), finder, after, clip, { shown: 1 - lin(0.66, 0.98, u), edge: lin(0.06, 0.4, u) * (1 - lin(0.66, 0.9, u)) });
  },
};

// ── 2.13 ──────────────────────────────────────────────────────

/** 2.13: the chair is empty. With "hear it" the light goes out. */
export function emptyChair(ctx, t, s) {
  const p = weberPlan(s);
  const see = leaving(t, p);
  const on = 1 - smooth(p.out + 0.02, p.out + 0.3, t);
  const lamp = mix(0.5, 0, smooth(p.heard - 0.5, p.heard + 0.4, t)) + 0.28 * on * smooth(p.heard - 0.5, p.heard + 0.4, t);
  hall(ctx, see, { lamp, dusk: 0.7 - 0.25 * (1 - on) });
  chair(ctx, see, lamp);
  const { x, y, w } = finderOnScreen(see);
  halo(ctx, x, y, 2.6 * w, '#8f8cff', 0.5 * on, { grain: 0.3 });
  rig(ctx, see, t, { lamp, picture: (c) => empty(c, on) });
  halo(ctx, x, y, 1.1 * w, '#cfc8ff', 0.35 * on, { grain: 0.2 });
}

// ── 2.14: the dark glass ──────────────────────────────────────

/** The pane on the screen, the man before it and the man in it: x = where he stands, k = px per metre there. The horizon of all is EYES. */
const PANE = { x0: 292, y0: -70, x1: 1596, y1: 906 };
const EYES = 428;
const HIM = { x: 508, k: 857 };
const MIRRORED = { x: 1190, k: 461 };
const TOUCH = [1012, 418]; // where the two hands meet on the glass

/** 0..1: how far his hand is up at the glass */
const handAtGlass = (t, p) => smooth(...p.lift, t) * (1 - smooth(...p.lower, t));

/** Night behind the glass. a 0..1 = how dark it still is */
function night(ctx, a) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), '#0f1348', sh(0, H, 0, 300, '#232a7c', 0.8), sh(0, -60, 0, 260, '#080a2c', 0.8));
  halo(ctx, 1500, 760, 720, '#3b46b8', 0.5, { flat: 0.6, grain: 0.3 });
  ctx.restore();
}

const mirror = () => memo('the man in the glass', () => canvas(W, H));
/** He in the glass: first in his white coat, and from the point where he touches it a hospital gown spreads. a 0..1 = how strong the mirror is */
function inTheGlass(ctx, t, p, a) {
  if (a <= 0) return;
  const h = 1.8 * MIRRORED.k;
  const y = EYES + 1.45 * MIRRORED.k;
  const up = handAtGlass(t, p);
  const put = ([px, py]) => [((px - MIRRORED.x) / h) * 1000, ((py - y) / h) * 1000];
  const [gx, gy] = put([TOUCH[0] + 14, TOUCH[1] + 6]);
  const reach = [mix(138, gx, up), mix(-436, gy, up)];
  const pose = { t, look: { ...CAST.weber, skin: ['#c98f78', '#ffe0c4', '#6a4668'] }, reach, up, big: 1.24, l: 0.35, r: 0.8, shade: 0.8 };
  const spread = 1000 * smooth(p.touch, p.touch + 0.74, t) ** 1.25;
  const done = spread > 860;
  halo(ctx, MIRRORED.x + 20, 520, 620, '#7b86f0', 0.42 * a, { grain: 0.3 });
  /** Somebody as one picture, so that nobody sees his body through his clothes while he fades. cut = he is only there inside ('destination-in') or outside ('destination-out') the soft circle round the hand */
  const asOne = (draw, cut) => {
    const [picture, c] = mirror();
    c.reset();
    draw(c, MIRRORED.x, y, h, pose);
    if (cut) {
      const edge = c.createRadialGradient(...TOUCH, Math.max(0, spread - 190), ...TOUCH, Math.max(1, spread));
      edge.addColorStop(0, '#000000');
      edge.addColorStop(1, 'rgba(0,0,0,0)');
      c.globalCompositeOperation = cut;
      c.fillStyle = edge;
      c.fillRect(0, 0, W, H);
    }
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.drawImage(picture, 0, 0);
    ctx.restore();
  };
  if (spread <= 1 || done) { // quite in the coat, or quite in the gown
    const draw = done ? patient : whiteCoatFront;
    if (a >= 1) draw(ctx, MIRRORED.x, y, h, pose);
    else asOne(draw);
    return;
  }
  asOne(whiteCoatFront, 'destination-out');
  asOne(patient, 'destination-in');
}
/** What lies on the glass itself: its colour and two broad gleams */
function onTheGlass(ctx, t, a) {
  if (a <= 0) return;
  form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), rgba('#1a2072', 0.34 * a));
  const slide = 14 * Math.sin(0.5 * t);
  for (const [x, w, much] of [[760, 150, 0.1], [960, 44, 0.09], [1420, 210, 0.08]]) form(ctx, [[x + 230 + slide, -80], [x + 230 + w + slide, -80], [x - 150 + w + slide, 940], [x - 150 + slide, 940]], rgba('#cfdcff', much * a));
}

/** The wall with the window in it, everything around the glass */
function wallAround(ctx) {
  const { x0, y0, x1, y1 } = PANE;
  const hole = (c, more) => { // the other way round than rect(), so it stays open
    c.moveTo(x0 - more, y0 - more);
    c.lineTo(x0 - more, y1 + more);
    c.lineTo(x1 + more, y1 + more);
    c.lineTo(x1 + more, y0 - more);
    c.closePath();
  };
  form(ctx, (c) => { c.rect(-900, -900, W + 1800, H + 1800); hole(c, 0); }, '#3a3088', sh(-60, 0, 300, 0, '#1a1355', 0.85), sh(0, H + 40, 0, 880, '#171050', 0.9), sh(W + 60, 0, 1560, 0, '#171050', 0.75));
  form(ctx, (c) => { c.rect(x0 - 44, y0 - 44, x1 - x0 + 88, y1 - y0 + 88); hole(c, 0); }, '#7a70cc', sh(x0 - 46, 0, x0 + 6, 0, '#c9c0fa', 0.7), sh(x1 + 50, 0, x1 - 4, 0, '#2a2170', 0.9), sh(0, y1 + 46, 0, y1 + 4, '#3a3088', 0.8));
  form(ctx, (c) => c.rect(x0 - 96, y1 + 34, x1 - x0 + 192, 44), '#9a90e2', sh(0, y1 + 80, 0, y1 + 40, '#332a84', 0.9), sh(x1 + 100, 0, x1 - 500, 0, '#2a2170', 0.6)); // the sill
  form(ctx, (c) => c.rect(x0 - 96, y1 + 78, x1 - x0 + 192, 26), rgba('#0f0b38', 0.6));
}

/** He himself, from behind, with one hand on the glass */
function atTheWindow(ctx, t, p) {
  const h = 1.8 * HIM.k;
  const y = EYES + 1.45 * HIM.k;
  const up = handAtGlass(t, p);
  const sinks = t > p.lower[0]; // up it goes close to the body, down in a wide arc round the shoulder: so the arm never folds up
  const [aside, lift] = sinks ? [112, 26] : [0, -60];
  const half = Math.sin(Math.PI * up);
  const palm = [mix(137, ((TOUCH[0] - HIM.x) / h) * 1000, up) + aside * half, mix(-440, ((TOUCH[1] - y) / h) * 1000, up) + lift * half];
  const look = { ...CAST.weber, coat: ['#c6c3ea', '#ffe9cf', '#544c9f'], skin: ['#b97f68', '#ffd9b0', '#6a4260'], hair: '#9fa3cc' };
  whiteCoat(ctx, HIM.x, y, h, {
    t, look, l: 1, r: 0.3, shade: 0.85, turn: 0.3, away: 0.9, nod: -0.08, lean: 6 * up,
    right: { palm, bend: -1, size: 118, wide: [46, 40, mix(30, 24, up)], how: { pose: mixPose(POSE.relaxed, POSE.open, up), side: 'right', yaw: 182, pitch: 0, roll: mix(172, 6, sinks ? up ** 1.5 : up) } }, left: 'pocket',
  });
}

/** The window at night with him in the glass, without the wall and without himself before it */
function windowPane(ctx, t, p) {
  night(ctx, 1);
  const { x0, y0, x1, y1 } = PANE;
  clipped(ctx, (c) => c.rect(x0, y0, x1 - x0, y1 - y0), (c) => {
    inTheGlass(c, t, p, 1);
    onTheGlass(c, t, 1);
  });
}

/** 2.14 */
export function glassPicture(ctx, t, s) {
  const p = weberPlan(s);
  windowPane(ctx, t, p);
  wallAround(ctx);
  atTheWindow(ctx, t, p);
}

const MIDDLE = { x: (PANE.x0 + PANE.x1) / 2, y: (PANE.y0 + PANE.y1) / 2, w: PANE.x1 - PANE.x0, h: PANE.y1 - PANE.y0 };
/** 2.13 → 2.14: we go up to the finder that has gone dark, and its black glass is a window at night. He comes out of the dark: first a dark shape before the glass, then there is light on him */
export const screenIsTheWindow = {
  k: 'fn',
  lead: 0.55,
  dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const p = weberPlan(s);
    const from = finderOnScreen(leaving(t, p));
    const share = smooth(0, 0.94, u);
    const grow = (a, b) => Math.exp(mix(Math.log(a), Math.log(b), share));
    const now = { w: grow(from.w, MIDDLE.w), h: grow(from.h, MIDDLE.h) };
    const along = (now.w - from.w) / (MIDDLE.w - from.w);
    now.x = mix(from.x, MIDDLE.x, along);
    now.y = mix(from.y, MIDDLE.y, along);
    const seen = { x: MIDDLE.x, y: MIDDLE.y, r: MIDDLE.w / 2 };
    const here = { x: now.x, y: now.y, r: now.w / 2 };
    const pane = (c) => c.rect(now.x - now.w / 2, now.y - now.h / 2, now.w, now.h);
    const full = (c) => c.rect(-60, -60, W + 120, H + 120);
    const him = () => { // he stands before the window, so its edges never cut him
      const lit = smooth(0.4, 0.68, u);
      if (lit >= 1) return through(ctx, seen, here, (c) => atTheWindow(c, t, p));
      const [picture, c] = memo('he before the window', () => canvas(W, H)); // as one picture, so that nobody can look through him
      c.reset();
      through(c, seen, here, (q) => atTheWindow(q, t, p));
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.globalCompositeOperation = 'source-atop';
      c.fillStyle = rgba('#120c42', 1 - lit);
      c.fillRect(0, 0, W, H);
      ctx.save();
      ctx.globalAlpha *= smooth(0.26, 0.5, u);
      ctx.drawImage(picture, 0, 0);
      return ctx.restore();
    };
    const black = smooth(0, 0.12, u); // the glass of the finder gets quite dark, then there is something behind it
    if (u < 0.6) {
      through(ctx, { x: from.x, y: from.y, r: from.w / 2 }, here, before);
      form(ctx, full, rgba('#120c42', smooth(0.06, 0.56, u)));
      if (black >= 1) clipped(ctx, pane, (c) => through(c, seen, here, (q) => windowPane(q, t, p)));
    } else {
      through(ctx, seen, here, after);
      form(ctx, (c) => {
        full(c);
        const [l, o, r, b] = [now.x - now.w / 2, now.y - now.h / 2, now.x + now.w / 2, now.y + now.h / 2];
        c.moveTo(l, o);
        c.lineTo(l, b);
        c.lineTo(r, b);
        c.lineTo(r, o);
        c.closePath();
      }, rgba('#120c42', 1 - smooth(0.62, 0.99, u)));
    }
    form(ctx, pane, rgba('#0c1042', black * (1 - smooth(0.2, 0.86, u))));
    if (u > 0.26) him();
    return undefined;
  },
};

/** 2.14 → 2.15: it gets light outside, so the mirror fades. The window goes past us, and before us lies the field in August. */
export const glassIsTheSky = {
  k: 'fn',
  lead: 0.3,
  dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const p = weberPlan(s);
    const light = smooth(0.1, 0.64, u);
    after(ctx);
    night(ctx, 1 - light);
    const size = Math.exp(mix(0, Math.log(3.9), smooth(0.1, 0.98, u)));
    scaled(ctx, 1240, 460, size, (c) => {
      c.translate(-1240, -460);
      clipped(c, (q) => q.rect(PANE.x0, PANE.y0, PANE.x1 - PANE.x0, PANE.y1 - PANE.y0), (q) => {
        inTheGlass(q, t, p, 1 - smooth(0, 0.34, u));
        onTheGlass(q, t, 1 - smooth(0.05, 0.5, u));
      });
      wallAround(c);
      atTheWindow(c, t, p);
    });
    return undefined;
  },
};
