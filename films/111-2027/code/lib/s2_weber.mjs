// 2.11, 2.13 and 2.14 · The corridor of his hospital in the evening, with one large window at its end, and behind it his field. Dr. Weber sits down before a film camera. We look over his shoulder, and on its monitor the real man comes into focus (clip C2).
// Then the monitor is dark and the lamp goes out. He stands at the window in a hospital gown and draws his white coat over it. We always see him from behind.
import {
  canvas, circlePts, form, glide, H, halo, limb, lin, memo, mix, mixHex, orb, rgba, s2, sh, W, words,
} from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';
import { smooth, through, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { fieldOutside, sunBehindTheBulb, sunOfAugust } from './s2_bulbs.mjs';
import { gownAndCoat } from './s2_gown.mjs';
import { sunDisc } from './s2_row.mjs';
import { whiteCoat } from './s2_whitecoat.mjs';
import { clipped, longShadow } from './s3_teile.mjs';
import { box, onFace } from './solid.mjs';

/** The corridor in metres: x across, y up, z towards its far end. The film camera stands at z = 0 and looks towards us, the window is in the wall at the far end. */
const HALL = { half: 1.75, high: 2.85, far: 5.6 };
const WINDOW = { half: 1.05, low: 0.8, top: 2.42, deep: 0.16 };
const RIG = 0.1;
const GLOBE = { at: [RIG, 1.98, 0], r: 0.165 };
/** The monitor beside the film camera, its screen towards us: its middle, and how wide it is (16:9) */
const MONITOR = { at: [0.78, 1.36, -0.1], wide: 0.5 };
const TALL16 = 9 / 16;
const SEAT = [-0.05, -1.5]; // the chair, [x, z]
const STANDS = [-0.28, 4.35]; // his place at the window
const TALL = 1.8;
/** The light outside: height of the sun in degrees, and the colour that comes in. First while he waits, then when he has not heard it. */
const EVENING = { sky: 2.5, glow: '#ffae72' };
const DUSK = { sky: -4, glow: '#c08ccb' };

/** When what happens in these three rows */
export function weberPlan(s) {
  const [film, heard, glass] = [timesOf(s, '2.11', '2.12'), timesOf(s, '2.13', '2.14'), timesOf(s, '2.14', '2.15')];
  const [studies, told, hospital] = [film.w('studies'), film.w('told'), film.w('hospital')];
  return {
    a: film.a, jeffrey: film.w('Jeffrey'), weber: film.w('Weber'), led: film.w('led'), one: film.w('one'), studies, b: film.b,
    walk: [film.a + 0.3, told - 0.26], sit: [told - 0.24, told + 0.48], go: [studies + 0.2, hospital + 0.1], live: told,
    heard: heard.a, never: heard.w('never'), out: heard.w('hear'),
    draw: [glass.w('cancer') + 0.04, glass.w('himself') + 0.46], end: glass.b,
  };
}

// ── the lens ──────────────────────────────────────────────────

/** It always looks straight along the corridor, and the horizon lies where it lies in his field: so the world outside stands still while we move */
const lens = (at) => eye({ at, cy: 640 });
/** 2.11: behind the whole scene, then over his shoulder */
const filming = (t, p) => lens(glide(t, [[p.a - 0.7, [-0.62, 1.34, -5.35]], [p.go[0], [-0.5, 1.3, -5.02]], [p.go[1], [0.36, 1.2, -2.95]], [p.b + 0.95, [0.36, 1.2, -2.7]]]));
/** 2.13 and 2.14: from the monitor past the film camera to the window, in one move */
const leaving = (t, p) => lens(glide(t, [
  [p.heard - 0.9, [0.36, 1.2, -2.7]], [p.never + 0.1, [0.33, 1.2, -2.6]], [p.out + 0.24, [-0.34, 1.27, -1.5]], [p.out + 0.9, [-0.47, 1.36, 0.15]], [p.out + 1.72, [0.1, 1.45, 2.42]], [p.end + 0.6, [0.13, 1.45, 2.7]],
]));
/** The monitor on the screen: middle, width, height */
function monitorOnScreen(see) {
  const [x, y, k] = see(MONITOR.at);
  return { x, y, w: MONITOR.wide * k, h: MONITOR.wide * TALL16 * k };
}

// ── the corridor ──────────────────────────────────────────────

/** The light of the globe on a wall: a soft round shine as one step of form(). a 0..1 */
const shine = (x, y, r, a, colour = '#e8956f') => (c) => halo(c, x, y, r, colour, a, { grain: 0.12, op: 'source-over' });
const DOORS = [[-1, 0.6], [-1, 3.3], [1, -2.2], [1, 0.9], [1, 3.4]];
/** A rectangle that stays open in a path, because it goes the other way round than rect() */
const open = (c, x0, y0, x1, y1) => {
  c.moveTo(x0, y0);
  c.lineTo(x0, y1);
  c.lineTo(x1, y1);
  c.lineTo(x1, y0);
  c.closePath();
};
/** What lies behind the glass, as long as nothing else is said: his field at this height of the sun */
const field = (height) => (c) => c.drawImage(fieldOutside(height), -80, -80, W + 160, H + 160);

/** The corridor. lamp 0..1 = the light of the globe, glow = colour of the light that comes in through the window, outside(ctx) draws what lies behind the glass (null: it is there already) */
function hall(ctx, see, { lamp, glow, outside }) {
  const near = see.at[2] + 0.3;
  const { half, high, far } = HALL;
  const quad = (...points) => points.map((point) => see(point).slice(0, 2));
  const on = Math.round(16 * lamp) / 16;
  const [[x0, y0], [x1, y1]] = [see([-WINDOW.half, WINDOW.top, far]), see([WINDOW.half, WINDOW.low, far])];
  const glass = far + WINDOW.deep;
  const [[gx0, gy0, gk], [gx1, gy1]] = [see([-WINDOW.half, WINDOW.top, glass]), see([WINDOW.half, WINDOW.low, glass])];
  if (outside) {
    if (gx0 <= 0 && gy0 <= 0 && gx1 >= W && gy1 >= H) outside(ctx);
    else clipped(ctx, (c) => c.rect(gx0, gy0, gx1 - gx0, gy1 - gy0), outside);
  }
  const wall = (hole, colour, ...steps) => form(ctx, (c) => { c.rect(-300, -300, W + 600, H + 600); open(c, ...hole); }, colour, ...steps);
  // the frame of the window, the four sides of its opening, the wall around it
  const thick = 0.04 * gk;
  wall([gx0 + thick, gy0 + thick, gx1 - thick, gy1 - thick], '#6d62c2', sh(gx0 - 2, 0, gx0 + thick, 0, '#a79bec', 0.6), sh(gx1 + 2, 0, gx1 - thick, 0, mixHex('#d8cdff', glow, 0.5), 0.8));
  const side = (points, share) => form(ctx, points, mixHex('#3d338f', glow, share), sh(...points[0], ...points[1], '#241b66', 0.55));
  side(quad([-half, WINDOW.top, far], [-WINDOW.half, WINDOW.top, glass], [WINDOW.half, WINDOW.top, glass], [half, WINDOW.top, far]), 0.08);
  side(quad([-WINDOW.half, high, far], [-WINDOW.half, WINDOW.top, glass], [-WINDOW.half, WINDOW.low, glass], [-WINDOW.half, 0, far]), 0.34);
  side(quad([WINDOW.half, high, far], [WINDOW.half, WINDOW.top, glass], [WINDOW.half, WINDOW.low, glass], [WINDOW.half, 0, far]), 0.42);
  side(quad([-WINDOW.half, WINDOW.low, far], [-WINDOW.half, WINDOW.low, glass], [WINDOW.half, WINDOW.low, glass], [WINDOW.half, WINDOW.low, far]), 0.6);
  wall([x0, y0, x1, y1], '#2c2372', sh(0, y1 + 0.5 * (y1 - y0), 0, y1, '#171050', 0.7), sh(x0 - 0.7 * (x1 - x0), 0, x0, 0, '#171050', 0.6), sh(x1 + 0.7 * (x1 - x0), 0, x1, 0, '#171050', 0.6));
  const sill = quad([-WINDOW.half - 0.1, WINDOW.low, far - 0.05], [WINDOW.half + 0.1, WINDOW.low, far - 0.05], [WINDOW.half + 0.1, WINDOW.low - 0.055, far - 0.05], [-WINDOW.half - 0.1, WINDOW.low - 0.055, far - 0.05]);
  form(ctx, sill, '#4a4099', sh(0, sill[2][1], 0, sill[0][1] - 2, mixHex('#8d82d8', glow, 0.35), 0.9));

  const [cx, cy, ck] = see([0, high, 0.1]);
  form(ctx, quad([-half - 0.02, high, near], [half + 0.02, high, near], [half + 0.02, high, far], [-half - 0.02, high, far]), '#2c2372', shine(cx, cy, 2.6 * ck, 0.75 * on), sh(0, see([0, high, far - 2.4])[1], 0, see([0, high, far])[1], mixHex('#2c2372', glow, 0.3), 0.6));
  for (const z of [-2.5, 0.3, 3.1]) if (z > near) form(ctx, quad([-0.42, high - 0.01, z], [0.42, high - 0.01, z], [0.42, high - 0.01, z + 0.36], [-0.42, high - 0.01, z + 0.36]), '#4a4099');

  const [fx, fy, fk] = see([RIG, 0, 0]);
  form(ctx, quad([-half - 0.02, 0, near], [half + 0.02, 0, near], [half + 0.02, 0, far], [-half - 0.02, 0, far]), '#241b68');
  if (fk < 9000 && see.at[2] < 0) {
    halo(ctx, fx, fy, 2.5 * fk, '#e8805a', 0.62 * on, { flat: 0.34, grain: 0.7 });
    halo(ctx, fx, fy, 1.2 * fk, '#ffb350', 0.4 * on, { flat: 0.3, grain: 0.4 });
  }
  const last = Math.max(near, far - 4.6); // the light of the window on the floor
  if (last < far - 0.2) form(ctx, quad([-0.92, 0, far - 0.06], [0.92, 0, far - 0.06], [1.3, 0, last], [-1.3, 0, last]), null, sh(0, see([0, 0, last])[1], 0, see([0, 0, far - 0.2])[1], glow, 0.62));

  for (const way of [-1, 1]) {
    const x = way * half;
    const [wx, wy, wk] = see([x, 1.85, 0.05]);
    const [farX, midX] = [see([x, 1, far])[0], see([x, 1, far - 2.6])[0]];
    const edge = way < 0 ? [-60, 340] : [W + 60, W - 340];
    const bright = way < 0 ? 0.62 : 1; // the left wall stays darker, words stand before it
    const lamplight = wk < 9000 && see.at[2] < 0;
    const light = (much) => [lamplight && shine(wx, wy, 2.9 * wk, much * bright * on), sh(midX, 0, farX, 0, mixHex('#463c98', glow, 0.55), 0.6), sh(edge[0], 0, edge[1], 0, '#171050', way < 0 ? 0.95 : 0.8)];
    form(ctx, quad([x, high, near], [x, high, far], [x, 0, far], [x, 0, near]), '#3d338f', ...light(0.8));
    form(ctx, quad([x, 0.96, near], [x, 0.96, far], [x, 0, far], [x, 0, near]), '#31277c', ...light(0.5));
    for (const [where, z] of DOORS) {
      if (where !== way || z < near + 0.1) continue;
      const wide = 1.06;
      form(ctx, quad([x, 2.19, z - 0.09], [x, 2.19, z + wide + 0.09], [x, 0, z + wide + 0.09], [x, 0, z - 0.09]), '#6a5fbe', ...light(0.6));
      form(ctx, quad([x, 2.1, z], [x, 2.1, z + wide], [x, 0, z + wide], [x, 0, z]), '#2f257c', ...light(0.4));
      const round = (r) => Array.from({ length: 40 }, (_, i) => see([x, 1.52 + r * Math.sin(i * 0.157), z + wide / 2 + r * Math.cos(i * 0.157)]).slice(0, 2));
      form(ctx, round(0.23), '#8a7fd6');
      form(ctx, round(0.18), '#131048', sh(0, see([x, 1.35, z])[1], 0, see([x, 1.7, z])[1], '#3a3a9c', 0.6));
      const [hx, hy, hk] = see([x, 1.02, z + 0.12]);
      form(ctx, circlePts(hx, hy, 0.035 * hk, 18), '#c9c0f4');
    }
    form(ctx, quad([x, 1, near], [x, 1, far], [x, 0.9, far], [x, 0.9, near]), '#8d82d8', ...light(0.8));
    form(ctx, quad([x, 0.885, near], [x, 0.885, far], [x, 0.862, far], [x, 0.862, near]), '#4fd0ea', sh(edge[0], 0, edge[1], 0, '#1f6f9a', 0.7)); // the thin night light under the handrail
    form(ctx, quad([x, 0.862, near], [x, 0.862, far], [x, 0.6, far], [x, 0.6, near]), null, sh(0, see([x, 0.862, far - 2])[1], 0, see([x, 0.66, far - 2])[1], '#37bde0', 0.16));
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

/** The film camera that looks at him, its tripod, the lamp over it, headphones on a hook and the monitor beside it. lamp 0..1, film 0..1 = it is running, picture(c) = what the monitor shows, 30 wide and 16.875 high */
function rig(ctx, see, { lamp, film = 0, picture, light = true }) {
  const to = ([o, u, r]) => see([RIG + r, u, -o]); // o = out of its front, towards us
  const from = [-see.at[2], see.at[1], see.at[0] - RIG];
  const on = Math.round(16 * lamp) / 16;
  const flat = (point) => to(point).slice(0, 2);
  const warm = mixHex('#8f86dc', '#ffd9a4', on);
  const k = to([0, 1.2, 0])[2];
  const cut = -see.at[2] - 0.1; // we go close past it: what reaches further out towards us than this is beside the lens already
  if (cut < 0.2) return; // by now all of it has left the picture
  const solid = ([[back, front], ...across], base, bright = 1) => {
    if (back > cut - 0.02) return;
    const size = [[back, Math.min(front, cut)], ...across];
    const above = (points) => sh(0, Math.min(points[0][1], points[1][1]) - 4, 0, mix(points[0][1], points[2][1], 0.55), warm, (0.25 + 0.6 * on) * bright);
    box(ctx, to, from, size, { out: [base, above], back: base, right: [mixHex(base, '#0d0a34', 0.4), above], left: [mixHex(base, '#0d0a34', 0.3), above], top: [mixHex(base, warm, 0.25 + 0.55 * on)], bottom: '#0f0b38' });
  };
  // tripod
  for (const angle of [270, 32, 148]) {
    const [c, n] = [Math.cos((angle * Math.PI) / 180), Math.sin((angle * Math.PI) / 180)];
    const [a, m, f] = [[0.05 * n, 1.26, 0.05 * c], [0.32 * n, 0.62, 0.32 * c], [0.56 * n, 0.01, 0.56 * c]];
    const near = to(m)[2];
    const [[ax], [mx, my], [px, py]] = [flat(a), flat(m), flat(f)];
    form(ctx, limb([flat(m), flat(f)], [0.013 * near, 0.012 * near]), '#8a80d2', sh(px + 0.02 * near, py, px - 0.01 * near, py, '#2a2270', 0.8));
    form(ctx, limb([flat(a), flat(m)], [0.03 * near, 0.024 * near]), '#2a2170', sh(mx - 0.05 * near, 0, mx, 0, warm, 0.5 + 0.3 * on), sh(ax + 0.06 * near, 0, ax, 0, '#120d3e', 0.7));
    form(ctx, circlePts(mx, my, 0.034 * near, 20), '#1a1454', sh(mx - 0.04 * near, my - 0.04 * near, mx, my, warm, 0.6));
    form(ctx, limb([flat([0, 0.72, 0]), flat(m)], [0.007 * near, 0.007 * near]), '#4a4099');
  }
  form(ctx, limb([flat([0, 1.3, 0]), flat([0, 0.66, 0])], [0.022 * k, 0.018 * k]), '#1f1860', sh(flat([0, 1, 0])[0] - 0.03 * k, 0, flat([0, 1, 0])[0], 0, warm, 0.5));
  // the pole of the lamp, the arm of the monitor
  form(ctx, limb([flat([-0.02, 1.5, 0]), flat([0, 1.86, 0])], [0.012 * k, 0.012 * k]), '#9a90e4');
  const [mx, my, mz] = [MONITOR.at[0] - RIG, MONITOR.at[1], -MONITOR.at[2]];
  form(ctx, limb([flat([0, 1.27, 0.04]), flat([0.02, 1.2, 0.3]), flat([mz - 0.05, 1.2, mx])], [0.016 * k, 0.018 * k, 0.016 * k]), '#4a4099', sh(0, flat([0, 1.24, 0.3])[1], 0, flat([0, 1.18, 0.3])[1], warm, 0.7));
  // body, handle, lens, the hood round the lens
  solid([[-0.07, 0.07], [1.24, 1.34], [-0.07, 0.07]], '#1a1454');
  solid([[-0.3, 0.2], [1.34, 1.56], [-0.09, 0.09]], '#2f277c');
  form(ctx, limb([flat([0.14, 1.55, 0]), flat([0.13, 1.655, 0]), flat([-0.13, 1.655, 0]), flat([-0.16, 1.55, 0])], [0.014 * k, 0.018 * k, 0.018 * k, 0.014 * k]), '#4a4099', sh(0, flat([0, 1.69, 0])[1], 0, flat([0, 1.63, 0])[1], warm, 0.8));
  solid([[0.2, 0.38], [1.38, 1.53], [-0.075, 0.075]], '#1f1860');
  solid([[0.37, 0.52], [1.325, 1.585], [-0.16, 0.16]], '#2a2170');
  if (cut > 0.53) onFace(ctx, to, [0.521, 1.585, -0.16], (c) => { // 32 wide, 26 high
    form(c, (q) => q.roundRect(3.4, 3.4, 25.2, 19.2, 1.6), '#0d0a34', sh(0, 23, 0, 12, '#241b66', 0.7));
    form(c, circlePts(16, 13, 8.8, 60), '#1a1454', sh(16, 3, 16, 9, warm, 0.45 + 0.4 * on));
    form(c, circlePts(16, 13, 7.6, 60), '#0a0830', orb(13.4, 9.6, 4.6, mixHex('#5a50b8', '#ffc98a', on), 0.5 + 0.35 * on, 1.4), orb(19.4, 16.4, 4.4, '#4a6ad8', 0.55, 1.4));
    form(c, limb([[10.6, 9.4], [12.6, 7.4], [15.2, 6.7]], [0.2, 0.75, 0.2], 14), rgba('#fff4de', 0.35 + 0.5 * on));
    form(c, circlePts(27.2, 23.9, 0.95, 18), mixHex('#4a3a60', '#ffb350', film));
    if (film > 0) halo(c, 27.2, 23.9, 5, '#ffb350', 0.7 * film, { grain: 0 });
  });
  const flap = (points, share) => cut > 0.7 && form(ctx, points.map(flat), mixHex('#1a1454', warm, share), sh(...flat(points[0]), ...flat(points[3]), '#120d3e', 0.5));
  flap([[0.52, 1.585, -0.16], [0.52, 1.585, 0.16], [0.68, 1.69, 0.185], [0.68, 1.69, -0.185]], 0.2 + 0.25 * on);
  for (const way of [-1, 1]) flap([[0.52, 1.585, way * 0.16], [0.52, 1.325, way * 0.16], [0.63, 1.31, way * 0.245], [0.63, 1.6, way * 0.245]], 0.08 + 0.1 * on);
  // the headphones on their hook
  const hang = Array.from({ length: 19 }, (_, i) => flat([0.1, 1.165 + 0.085 * Math.sin((i / 18) * Math.PI), -0.2 + 0.082 * Math.cos((i / 18) * Math.PI)]));
  form(ctx, limb([flat([0, 1.29, -0.05]), flat([0.06, 1.262, -0.13]), flat([0.1, 1.245, -0.2])], [0.007 * k, 0.007 * k, 0.007 * k]), '#6a5fbe');
  form(ctx, limb(hang, [0.009 * k, 0.013 * k, 0.009 * k], 40), '#4a4099', sh(0, flat([0.1, 1.27, -0.2])[1], 0, flat([0.1, 1.2, -0.2])[1], warm, 0.8));
  for (const way of [-1, 1]) {
    const [hx, hy] = flat([0.1, 1.145, -0.2 + way * 0.082]);
    form(ctx, (c) => c.roundRect(hx - 0.022 * k, hy - 0.042 * k, 0.044 * k, 0.084 * k, 0.018 * k), '#231a66', sh(hx - 0.03 * k, hy - 0.05 * k, hx + 0.01 * k, hy, warm, 0.65));
  }
  // the monitor
  const [half, tall] = [MONITOR.wide / 2, (MONITOR.wide * TALL16) / 2];
  solid([[mz - 0.05, mz - 0.001], [my - tall - 0.02, my + tall + 0.02], [mx - half - 0.02, mx + half + 0.02]], '#1d1660', 0.7);
  onFace(ctx, to, [mz, my + tall, mx - half], (c) => {
    c.scale(5 / 3, 5 / 3);
    form(c, (q) => q.rect(0, 0, 30, 30 * TALL16), '#0d1040');
    clipped(c, (q) => q.rect(0, 0, 30, 30 * TALL16), picture);
  });
  if (light) globe(ctx, ...see(GLOBE.at).slice(0, 2), GLOBE.r * see(GLOBE.at)[2], lamp); // last of all, as in sunIsTheLamp: its glow lies over everything
}

/** The chair before the film camera, its back towards us. part: 'seat' = what he sits on, 'back' = what is between him and us */
function chair(ctx, see, part) {
  const to = ([o, u, r]) => see([r, u, -o]);
  const from = [-see.at[2], see.at[1], see.at[0]];
  if (to([-SEAT[1] + 0.24, 0.5, SEAT[0]])[3] < 0.3) return;
  const flat = (point) => to(point).slice(0, 2);
  const [base, warm, dark] = ['#5d52b0', '#ffd9b0', '#241b66'];
  const [x0, x1] = [SEAT[0] - 0.22, SEAT[0] + 0.22];
  const [front, back] = [-SEAT[1] - 0.2, -SEAT[1] + 0.22]; // o of its front edge and of its back
  const k = to([back, 0.5, SEAT[0]])[2];
  const post = (o, x, top, low = 0) => form(ctx, limb([flat([o, top, x]), flat([o, low, x])], [0.016 * k, 0.014 * k]), mixHex(base, dark, 0.4), sh(flat([o, 1, x])[0] - 0.02 * k, 0, flat([o, 1, x])[0] + 0.004 * k, 0, warm, 0.4));
  if (part === 'seat') {
    for (const x of [x0 + 0.03, x1 - 0.03]) post(front, x, 0.45);
    box(ctx, to, from, [[front, back], [0.43, 0.475], [x0, x1]], { out: [mixHex(base, dark, 0.3)], top: [mixHex(base, warm, 0.4)], right: dark, left: dark, bottom: dark });
    return;
  }
  for (const x of [x0 + 0.02, x1 - 0.02]) post(back, x, 0.93);
  box(ctx, to, from, [[back - 0.02, back + 0.015], [0.66, 0.95], [x0, x1]], { out: [base, (points) => sh(0, points[2][1], 0, points[0][1], dark, 0.55), (points) => sh(0, points[0][1] - 4, 0, mix(points[0][1], points[2][1], 0.22), warm, 0.7)], top: '#ffe6c4', right: dark, left: dark });
}

// ── what the monitor shows ────────────────────────────────────

/** The corridor and the man, quite out of focus. seen 0..1 = he sits before the lens */
function outOfFocus(c, t, seen) {
  const blot = (x, y, r, colour, a, tall = 1) => halo(c, x, y, r, colour, a, { grain: 0, op: 'source-over', flat: tall });
  form(c, (q) => q.rect(-1, -1, 32, 19), '#6257a8');
  blot(27, 7, 17, '#dfe8ff', 1);
  blot(20, 5, 8, '#f6f9ff', 0.8);
  blot(1, 3, 9, '#3a2f86', 0.8);
  blot(9.4, 19 + 4 * (1 - seen), 13, '#e8c4c8', seen, 1.05);
  blot(9 + 0.2 * Math.sin(1.1 * t), 6.4 + 4 * (1 - seen), 6, '#d9937c', 0.95 * seen, 1.15);
}
/** Thin lines on it: four corners and a cross */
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
/** Switched off: black glass with a pale gleam */
function dark(c) {
  form(c, (q) => q.rect(-1, -1, 32, 19), '#0c1042', sh(0, 19, 0, 4, '#1c2064', 0.8));
  for (const [x, w] of [[6, 2.6], [10.4, 0.9]]) form(c, [[x + 4, -1], [x + 4 + w, -1], [x - 3 + w, 18], [x - 3, 18]], rgba('#aab6ff', 0.14));
}

// ── 2.11 ──────────────────────────────────────────────────────

/** His way from the right edge of the picture past the chair to its front */
function walking(t, p) {
  const long = 3.9;
  const [start, end] = p.walk;
  const way = glide(t, [[start - 0.4, -0.5], [start, 0], [end - 0.5, 0.88 * long], [end, long]]);
  const u = Math.max(0, way) / long;
  const [a, b, c, d] = [[1.95, -4.2], [1.1, -2.7], [0.86, -1.2], [SEAT[0], SEAT[1] + 0.2]];
  const at = [0, 1].map((i) => (1 - u) ** 3 * a[i] + 3 * u * (1 - u) ** 2 * b[i] + 3 * u * u * (1 - u) * c[i] + u ** 3 * d[i]);
  return { at, ph: way / 1.08, amp: 1 - smooth(end - 0.5, end, t) };
}
/** The colours of his coat from behind: n 0..1 = how much of the lamplight comes round him */
const inTheLight = (look, u) => {
  const n = Math.round(12 * u) / 12;
  return { ...look, coat: [mixHex('#4a408f', '#b1a9e2', n), mixHex('#ffb878', '#fff1d8', n), mixHex('#231a62', '#544a9e', n)], skin: [mixHex('#6d4660', '#b97f70', n), '#ffd9b0', mixHex('#3c2450', '#6d4660', n)], hair: mixHex('#55508f', '#a3a5d2', n), legs: ['#1c1758', '#a99ff0', '#0f0b38'] };
};
function drWeber(ctx, see, t, p) {
  const { at: [x, z], ph, amp } = walking(t, p);
  const [sx, sy, k, deep] = see([x, 0, z]);
  if (deep < 0.5 || sx > W + 0.4 * k) return;
  const h = TALL * k;
  const sit = smooth(...p.sit, t);
  whiteCoat(ctx, sx, sy + 0.214 * h * sit, h, { t, look: inTheLight(CAST.weber, smooth(-4, -1.7, z)), l: 0.75, r: 1, shade: 0.7, ph, amp, turn: -0.28 * (1 - amp) * (1 - sit) + 0.12 * sit, nod: 0.05 * sit, left: 'down', right: 'down' });
}

/** The two lines of 2.11 */
function hisName(ctx, t, p) {
  const a = 1 - smooth(p.studies + 1.06, p.studies + 1.46, t);
  if (a <= 0 || t < p.a) return;
  ctx.save();
  ctx.globalAlpha *= a;
  words(ctx, t, [{ w: 'DR.', t: p.a + 0.16 }, { w: 'JEFFREY', t: p.jeffrey }, { w: 'WEBER', t: p.weber }], 108, 232, { size: 124, lead: 0 });
  words(ctx, t, [{ w: 'LED', t: p.led }, { w: 'ONE', t: p.one }, { w: 'OF', t: p.one + 0.22 }, { w: 'THE', t: p.studies - 0.08 }, { w: 'STUDIES', t: p.studies }], 112, 322, { size: 70, lead: 0 });
  ctx.restore();
}
const onTheMonitor = (t, p) => (c) => { outOfFocus(c, t, smooth(p.sit[0], p.sit[1], t)); marks(c, smooth(p.live, p.live + 0.3, t)); };

/** 2.11 */
export function filmPicture(ctx, t, s) {
  const p = weberPlan(s);
  const see = filming(t, p);
  hall(ctx, see, { lamp: 1, glow: EVENING.glow, outside: field(EVENING.sky) });
  rig(ctx, see, { lamp: 1, film: smooth(p.live - 0.1, p.live + 0.1, t), picture: onTheMonitor(t, p) });
  const nearer = walking(t, p).at[1] < SEAT[1] - 0.2; // he is still between us and the chair
  if (nearer) { chair(ctx, see, 'seat'); chair(ctx, see, 'back'); drWeber(ctx, see, t, p); } else { chair(ctx, see, 'seat'); drWeber(ctx, see, t, p); chair(ctx, see, 'back'); }
  hisName(ctx, t, p);
}

/** 2.10 → 2.11: we go backwards out of the field through a window, and its wall closes round the evening. Only the low sun does not go with it: it stays where it is and becomes the lamp over a film camera, whose stand comes up under it. */
export const sunIsTheLamp = {
  k: 'fn',
  lead: 0.36,
  dur: 1.34,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const p = weberPlan(s);
    const goal = filming(t, p);
    const glass = HALL.far + WINDOW.deep;
    const [near, away] = [1.42, glass - goal.at[2]];
    const back = Math.exp(mix(Math.log(near), Math.log(away), s2(u))); // metres from the glass: the window shrinks evenly for the eye
    const along = (back - near) / (away - near);
    const see = lens([mix(0, goal.at[0], along), goal.at[1], glass - back]);
    hall(ctx, see, { lamp: smooth(0.25, 0.8, u), glow: EVENING.glow, outside: (c) => {
      before(c);
      const later = smooth(0.6, 0.98, u); // it gets a little later out there, and he is not in the picture any more
      if (later <= 0) return;
      c.save();
      c.globalAlpha *= later;
      field(EVENING.sky)(c);
      c.restore();
    } });
    const [sun, [lx, ly, lk]] = [sunBehindTheBulb(t, s), goal(GLOBE.at)];
    const lamp = { x: lx, y: ly, r: GLOBE.r * lk };
    const share = smooth(0.1, 0.86, u);
    const now = { x: mix(sun.x, lamp.x, share), y: mix(sun.y, lamp.y, share), r: mix(sun.r, lamp.r, share) };
    const under = 980 * (1 - smooth(0.2, 0.9, u)) ** 1.6;
    if (under < 960) through(ctx, lamp, { ...now, y: now.y + under }, (c) => rig(c, goal, { lamp: smooth(0.3, 0.85, u), picture: onTheMonitor(t, p), light: false }));
    ctx.save();
    ctx.globalAlpha *= smooth(0.02, 0.2, u) * (1 - smooth(0.5, 0.84, u));
    halo(ctx, now.x, now.y, 5 * now.r, '#e8805a', 0.7, { grain: 0.3 });
    sunDisc(ctx, now.x, now.y, now.r, 1, 0.2);
    ctx.restore();
    ctx.save();
    ctx.globalAlpha *= smooth(0.42, 0.8, u);
    globe(ctx, now.x, now.y, now.r, 1);
    ctx.restore();
    chair(ctx, see, 'seat');
    chair(ctx, see, 'back');
    drWeber(ctx, goal, t, p);
    hisName(ctx, t, p);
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
 * The real picture on the monitor. near 0 = as small as the monitor … 1 = it fills the screen, and `outside` came along as if we had bent down to it
 * shown 0..1 = the picture, edge 0..1 = a bright rim around it, soft 0..1 = out of focus
 */
function filmOnTheMonitor(ctx, near, monitor, outside, clip, { shown, edge, soft = 0 }) {
  const grow = (from, to) => Math.exp(mix(Math.log(from), Math.log(to), near));
  const [x, y] = [mix(monitor.x, W / 2, near), mix(monitor.y, H / 2, near)];
  const [w, h] = [grow(monitor.w, W), grow(monitor.h, H)];
  through(ctx, { x: monitor.x, y: monitor.y, r: monitor.w / 2 }, { x, y, r: w / 2 }, outside);
  if (shown <= 0) return;
  const frame = (more) => (c) => c.roundRect(x - w / 2 - more, y - h / 2 - more, w + 2 * more, h + 2 * more, 0.006 * w * (1 - near));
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

/** 2.11 → C2: the monitor comes into focus, the real Dr. Weber is on it, and his picture opens to the full screen */
export const finderOpens = {
  k: 'fn',
  lead: 1.32,
  dur: 1.77, // ends between two frames of the real film
  fn(ctx, u, before, clip, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return clip(ctx);
    const monitor = monitorOnScreen(filming(t, weberPlan(s)));
    return filmOnTheMonitor(ctx, s2(lin(0.48, 1, u)), monitor, before, clip, { shown: lin(0, 0.2, u), edge: lin(0.46, 0.6, u) * (1 - lin(0.75, 0.98, u)), soft: 1 - lin(0.2, 0.52, u) });
  },
};
/** C2 → 2.13: it closes into the monitor again, and with "never" the monitor is switched off */
export const finderCloses = {
  k: 'fn',
  lead: 0.12,
  dur: 1.2, // over before the frames of the real film are
  fn(ctx, u, clip, after, t, s) {
    if (u === 0) return clip(ctx);
    if (u >= 1) return after(ctx);
    const p = weberPlan(s);
    const monitor = monitorOnScreen(leaving(t, p));
    return filmOnTheMonitor(ctx, 1 - s2(lin(0, 0.62, u)), monitor, after, clip, { shown: 1 - smooth(p.never, p.never + 0.2, t), edge: lin(0.06, 0.4, u) * (1 - lin(0.66, 0.9, u)) });
  },
};

// ── 2.13 and 2.14 ─────────────────────────────────────────────

/** His colours at the window: first the lamp behind us still falls on his back (lamp 1), then only the evening comes round him */
const atDusk = (lamp) => {
  const n = Math.round(12 * lamp) / 12;
  return { ...CAST.weber, coat: [mixHex('#a7a2de', '#c9c1ea', n), mixHex('#ffdcc6', '#fff0d8', n), mixHex('#473d94', '#6a5fb4', n)], skin: [mixHex('#a06a66', '#bd8674', n), '#ffcfae', '#553458'], hair: mixHex('#8b8fc4', '#a9abd6', n), legs: ['#1f1a5c', '#8e84dc', '#100c3a'], shoe: '#17124a' };
};
/** He stands at the window and looks out, his back to us */
function himAtTheWindow(ctx, see, t, p, lamp) {
  const [x, y, k, deep] = see([STANDS[0], 0, STANDS[1]]);
  if (deep < 0.35 || x < -0.35 * k) return;
  const h = TALL * k;
  const on = smooth(...p.draw, t);
  if (y < H + 40) {
    const [tx, ty] = see([STANDS[0] - 0.25, 0, Math.max(see.at[2] + 0.8, STANDS[1] - 3)]);
    longShadow(ctx, [x, y], [tx, ty], h, (c, flat) => whiteCoat(c, 0, 0, 1000, { t, look: flat }), { colour: '#0c0836', a: 0.42 });
  }
  gownAndCoat(ctx, x, y, h, { on, t, look: atDusk(lamp), l: 0.8, r: 0.9, shade: 0.72, turn: 0.22, away: 0.95, nod: -0.06 + 0.1 * Math.sin(Math.PI * on) });
}

/** 2.13 and 2.14 in one move: the monitor is dark, with "hear it" the lamp goes out, and at the end of the corridor he stands at the window */
export function windowPicture(ctx, t, s) {
  const p = weberPlan(s);
  const see = leaving(t, p);
  const lamp = 0.7 * (1 - smooth(p.out + 0.02, p.out + 0.3, t));
  hall(ctx, see, { lamp, glow: DUSK.glow, outside: field(DUSK.sky) });
  himAtTheWindow(ctx, see, t, p, lamp);
  rig(ctx, see, { lamp, picture: dark });
}

/** 2.14 → 2.15: we go past him through the window. When he is out of the picture, the light of one evening in August runs out from the sun over the dark field. */
export const glassIsTheSky = {
  k: 'fn',
  lead: 0.56,
  dur: 1.3,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const p = weberPlan(s);
    const from = leaving(t, p).at;
    const share = smooth(0, 1, 0.2 * u + 0.8 * s2(u));
    const see = lens([mix(from[0], 0.42, smooth(0, 0.6, u)), 1.45, mix(from[2], HALL.far + WINDOW.deep - 0.84, share)]);
    const light = 2900 * smooth(0.38, 1, u) ** 1.2;
    const dusk = field(DUSK.sky);
    if (light < 2) dusk(ctx);
    else {
      after(ctx);
      const [x, y] = sunOfAugust(t, s);
      const [picture, c] = memo('the dusk that goes', () => canvas(W, H));
      c.reset();
      dusk(c);
      const hole = c.createRadialGradient(x, y, 0.6 * light, x, y, light); // its middle is whole from the beginning, because he stands there
      hole.addColorStop(0, '#000000');
      hole.addColorStop(1, 'rgba(0,0,0,0)');
      c.globalCompositeOperation = 'destination-out';
      c.fillStyle = hole;
      c.fillRect(0, 0, W, H);
      ctx.drawImage(picture, 0, 0);
    }
    hall(ctx, see, { lamp: 0, glow: mixHex(DUSK.glow, EVENING.glow, Math.round(12 * smooth(0.4, 0.9, u)) / 12), outside: null });
    himAtTheWindow(ctx, see, t, p, 0);
    return undefined;
  },
};
