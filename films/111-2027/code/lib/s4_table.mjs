// 4.19 to 4.21 · A table without an end, at night. A disc rolls from folder to folder and ticks them off, always in the same beat. One slips away under it and falls over the edge: it simply moves on to the next.
// Outside it gets light and dark again, the beat stays. Then the yellow folder slips, and this time we fall with it, into the shadow under the table.
// Metres: x along the table, y up, z away from us. The camera always looks straight ahead, only its height and its lens shift change.
import {
  art, circlePts, clamp, form, H, halo, limb, lin, mix, mixHex, P, prng, rgba, s2, sh, W,
} from '../../../../bausatz/index.mjs';
import { eye, outline } from './eye.mjs';
import { turbine } from './machine.mjs';
import { chance } from './needed.mjs';
import { COVER, folder, laid, onCover } from './s4_folder.mjs';
import { SIGN_AT, yesSign } from './s4_hole.mjs';
import { type } from './s3_teile.mjs';

const TOP = 0.76; // height of the table
const [FRONT, REAR, THICK] = [1.7, 2.7, 0.045];
const SPACE = 0.74; // from one folder to the next
const SIZE = 0.68;
const LIE = 0.028 * SIZE; // half as thick as a folder
const DISC = { r: 0.2, z: 2.14 };
const WALL = 4.4;
const BEAT = 0.56;
export const YOURS = 8; // the folder with your name, counted from the first one that falls

export function tablePlan(s) {
  const wrong = s.w('wrong') - 0.03;
  const yours = wrong + YOURS * BEAT;
  const light = s.r('4.20') + 0.12;
  return { wrong, yours, light, dark: light + 0.86, down: yours + 0.1, you: s.w('you'), out: s.r('4.22') };
}
/** 0 = night … 1 = day. It dawns once and gets dark again while the disc works on */
const dayAt = (t, p) => s2(lin(p.light, p.light + 0.5, t)) * (1 - s2(lin(p.dark, p.dark + 0.5, t)));

/** We ride along with the disc, and when your folder falls we stop and go down with it */
export function tableCamera(t, p) {
  const speed = SPACE / BEAT;
  const stop = p.yours - 0.05;
  const run = Math.min(t, stop) - p.wrong;
  const BRAKE = 0.62;
  const brake = clamp((t - stop) / BRAKE);
  const x = 0.2 + speed * (run + BRAKE * (brake - (brake * brake) / 2));
  const down = s2(lin(p.down, p.down + 1.05, t));
  return eye({ at: [x, mix(1.32, 0.62, down), 0], f: 1500, cx: W / 2, cy: mix(330, 160, down), near: 0.1 });
}

// ── the disc ──
/** Where it is: a rest on every folder, then on to the next. Folder 0 is the one it gets wrong */
const discX = (t, p) => { const beats = (t - p.wrong) / BEAT; const n = Math.floor(beats); return SPACE * (n + s2(lin(0.26, 1, beats - n))); };
function disc(ctx, see, t, p) {
  const x = discX(t, p);
  const next = Math.round(x / SPACE);
  const there = !(next === 0 && t > p.wrong - 0.05) && !(next === YOURS && t > p.yours - 0.05);
  const lift = there ? 2 * LIE * s2(lin(0.33, 0.21, Math.abs(x - next * SPACE))) : 0;
  const [sx, sy, k] = see([x, TOP + lift + DISC.r, DISC.z]);
  const r = DISC.r * k;
  if (sx < -2 * r || sx > W + 2 * r) return;
  const [fx, fy] = see([x, TOP + lift, DISC.z]);
  if (see.at[1] > TOP) {
    halo(ctx, fx, fy + 6, 2.3 * r, P.c2, 0.85, { flat: 0.24, grain: 0.5 });
    form(ctx, (c) => c.ellipse(fx, fy + 3, 0.5 * r, 0.07 * r, 0, 0, 7), rgba('#0a0b38', 0.75));
  }
  form(ctx, circlePts(sx + 0.075 * r, sy + 0.012 * r, r, 60), '#0a3a56', sh(sx + 1.1 * r, 0, sx + 0.6 * r, 0, P.c2, 0.6)); // it is as thick as a wheel
  turbine(ctx, sx, sy, r, { turn: x / DISC.r, blur: 0.12, lit: 1, glow: 0.55 });
}
/** By day the sun wanders over the sky, and the shadow of the disc turns round it on the table */
function shadowOfDisc(ctx, see, t, p, day) {
  if (day < 0.03) return;
  const x = discX(t, p);
  const way = mix(1.9, -1.9, lin(p.light, p.dark + 0.4, t));
  const patch = circlePts(0, DISC.r, DISC.r, 40).map(([u, v]) => see([x + u + v * way, TOP + 0.001, Math.max(FRONT, DISC.z - v * 0.75)]));
  form(ctx, patch, rgba('#3a2a6e', 0.55 * day));
}

// ── the folders ──
/** What is on a cover: a label, and a tick when the disc has been there */
const INK = '#2b2470';
const yourName = (c) => {
  form(c, (q) => q.roundRect(-31, -17, 62, 34, 3), '#fff6df', sh(-34, 22, 22, -12, '#d99a4a', 0.4));
  type(c, 'YOU', 0, 8.6, { size: 24, font: 'sans', weight: 800, align: 'center', color: '#2a1a55' });
};
const label = (c) => {
  form(c, (q) => q.roundRect(-20, -10, 40, 20, 2), rgba('#fff4e2', 0.92));
  for (const [y, long] of [[-3, 28], [3.4, 17]]) form(c, limb([[-14, y], [-14 + long, y]], [1.5, 1.5], 4), rgba(INK, 0.75));
};
const ticked = (share) => (c) => {
  form(c, circlePts(0, 0, 17 * share, 40), '#0f6f92', sh(18, 18, -6, -10, '#063a56', 0.8));
  form(c, limb([[-8, 0], [-2, 7], [10, -8]], [2.9 * share, 3.2 * share, 2.9 * share], 20), '#dffbff');
};
const LABEL = [0.23, 0]; // where your name lies on the cover
const cover = ({ yours, tick }) => (yours ? [[LABEL, yourName]] : [[[0.29, -0.05], label], ...(tick > 0 ? [[[-0.17, 0.08], ticked(tick)]] : [])]);
/** Folder n at t: { where, air } — air = it has left the table */
function folderAt(n, t, p) {
  const base = [n * SPACE, TOP + LIE, 2.16];
  const hit = n === 0 ? p.wrong - 0.12 : n === YOURS ? p.yours - 0.12 : Infinity;
  const since = t - hit;
  if (since <= 0) return { where: laid(base, [0, 0, 1], [0, 1, 0], SIZE), air: false };
  // it is pushed away askew, tilts over the edge and falls
  const slide = Math.min(1, since / 0.4) ** 1.8;
  const falling = Math.max(0, since - 0.36);
  const turn = -0.5 * slide - 0.25 * Math.min(0.42, falling);
  const free = TOP + LIE - 4.9 * falling * falling;
  const lands = 0.4;
  const steep = 1.15 * s2(lin(0, 0.3, falling)) * (n === YOURS ? 1 - s2(lin(lands - 0.05, lands + 0.13, falling)) : 1);
  const y = n === YOURS ? Math.max(free, 0.012 + LIE + 0.3 * Math.sin(steep) * lin(0.2, 0.4, falling)) : free;
  const x = base[0] + 0.24 * slide + 0.55 * Math.min(falling, 0.62) - 0.35 * Math.min(falling, 0.62) ** 2;
  const z = mix(base[2], 1.6, slide) - 0.55 * Math.min(falling, 0.5);
  const ahead = [Math.sin(turn) * Math.cos(steep), Math.sin(steep), Math.cos(turn) * Math.cos(steep)];
  const out = [-Math.sin(turn) * Math.sin(steep), Math.cos(steep), -Math.cos(turn) * Math.sin(steep)];
  return { where: laid([x, y, z], ahead, out, SIZE), air: falling > 0, landed: lin(lands, lands + 0.2, falling) };
}
/** bare = only what is round it: its shadow, the paper that slips out, the dark that closes over it. For the way into the next picture, there it stretches */
function drawFolder(ctx, see, t, p, n, day, bare = false) {
  const { where, air, landed } = folderAt(n, t, p);
  const yours = n === YOURS;
  const done = n !== 0 && !yours ? s2(lin(0.02, 0.16, t - p.wrong - n * BEAT)) : 0;
  const tone = yours ? 'you' : chance(n, 3) > 0.55 ? 'blue' : 'sand';
  if (landed > 0) {
    const shade = [[-0.36, -0.27], [-0.36, 0.27], [0.36, 0.27], [0.36, -0.27]].map(([a, r]) => { const point = where.put([a * 1.6, 0, r * 1.55]); return see([point[0] + 0.03, 0.002, point[2] - 0.02]); });
    form(ctx, shade, rgba('#050524', 0.6 * landed));
    const sheet = [[-0.47, -0.3], [0.38, -0.3], [0.38, 0.33], [-0.47, 0.33]].map(([a, r]) => see(where.put([a - 0.17 * s2(landed), -0.01, r])));
    form(ctx, sheet, '#cfc6ea', sh(sheet[0][0], sheet[0][1], sheet[1][0], sheet[1][1], '#5c50a6', 0.5)); // a paper slips out
  }
  if (!bare) folder(ctx, see, where, { tone, light: [-0.35, 0.75, -0.55], dim: mix(0.3, 0.02, day) * (air && !yours ? 1.5 : 1) + (yours ? 0.1 * (landed ?? 0) + 0.2 * s2(lin(p.you + 0.35, p.out - 0.3, t)) : 0), lies: !air, write: cover({ yours, tick: done }) });
  if (landed > 0) form(ctx, (c) => c.rect(-40, see([0, 0, 2.4])[1], W + 80, H), null, sh(W * 0.95, H + 60, W * 0.2, 420, '#07072c', 0.5 * s2(lin(p.you + 0.2, p.out - 0.3, t)))); // and the shadow closes over it
}

// ── the room ──
const SKYLINE = { wide: 2500, high: 700, line: 330 };
/** The city behind the windows, only its houses. The same twice: at night with its lights, and by day. The horizon lies SKYLINE.line px below the upper edge */
const skyline = (bright) => art(`skyline behind the table ${bright}`, SKYLINE.wide, SKYLINE.high, (c) => {
  const { wide, high, line } = SKYLINE;
  const random = prng(2207);
  const house = ([x, top, across], step, [tone, light, foot], dots, attic = false) => {
    form(c, (q) => { q.rect(x, top, across, high - top); if (attic) q.rect(x + across * 0.3, top - 16, across * 0.3, 18); }, tone, sh(x + across + 6, 0, x + across * 0.35, 0, light, 0.75), sh(0, high, 0, line - 30, foot, 0.8));
    for (let v = top + 13; v < high - 60; v += step) for (let h = x + 9; h < x + across - 8; h += step * 0.8) { const on = random(); if (dots && on > 0.62) form(c, (q) => q.rect(h, v, 5, 5.5), on > 0.9 ? '#9fe9ff' : '#ffd9a0'); }
  };
  const houses = (count, tallest, tones, dots) => {
    let x = -30;
    while (x < wide) {
      const across = 44 + 78 * random();
      if (count === 0 && x + across > 1470 && x < 1590) { x = 1590; continue; } // here stands the tower
      const tall = tallest * (0.42 + 0.58 * random());
      const [gap, step, warm] = [4 + 26 * random() ** 2, 13 + 4 * random(), random()];
      house([x, line - tall, across], step, tones, dots, warm > 0.72);
      x += across + gap * (count > 0 ? 1 : 1.6);
    }
  };
  houses(1, 190, bright ? ['#86a9dc', '#c3d3ee', '#a9b9e2'] : ['#443a8e', '#7a4f96', '#54408e'], false);
  const [mast, x0] = [['#e0784a', '#ffd0a0'], 1530];
  if (!bright) halo(c, x0, line - 120, 190, '#ff9f5a', 0.6);
  for (const side of [-1, 1]) form(c, limb([[x0 + side * 46, line + 60], [x0 + side * 22, line - 70], [x0 + side * 5, line - 200], [x0, line - 268]], [5, 4, 3, 1.4], 40), mast[0], sh(x0 + 40, 0, x0 - 20, 0, mast[1], 0.7));
  for (const [dy, half] of [[-6, 34], [-64, 23], [-118, 14]]) form(c, (q) => q.rect(x0 - half, line + dy, 2 * half, 6), mast[1]);
  for (const [dy, half] of [[30, 41], [-34, 29], [-90, 19], [-146, 10]]) for (const side of [-1, 1]) form(c, limb([[x0 - side * half, line + dy + 24], [x0 + side * half * 0.8, line + dy - 24]], [1.7, 1.7], 4), mast[0]);
  const near = bright ? ['#5b78c0', '#9fb4e2', '#7f94d0'] : ['#23246e', '#3a378c', '#2c2a7a'];
  houses(0, 132, near, !bright);
  for (const low of [[1424, line + 4, 48], [1476, line + 34, 62], [1541, line + 20, 45]]) house(low, 14, near, !bright); // low houses hide its feet
});
function outside(ctx, see, t, p, day) {
  const line = see([0, see.at[1], 900])[1];
  const tone = (night, light) => mixHex(night, light, day);
  form(ctx, (c) => c.rect(-40, -40, W + 80, line + 400), tone('#2a2b84', '#7fbbe6'), sh(0, line - 420, 0, line - 120, tone('#0a1046', '#2f7fd0'), 0.95), sh(0, line + 60, 0, line - 210, tone('#a4608f', '#ffdcae'), 0.85));
  if (day > 0) {
    const along = lin(p.light + 0.02, p.dark + 0.46, t); // the sun crosses the whole sky meanwhile
    const [sx, sy] = [mix(-60, W + 60, along), line + 40 - 300 * Math.sin(Math.PI * along)];
    halo(ctx, sx, sy, 460, '#fff0c0', 0.85 * day, { grain: 0.3 });
    form(ctx, circlePts(sx, sy, 56, 50), rgba('#fffbe6', s2(lin(0.12, 0.6, day))));
  }
  const [x, y] = [W / 2 - SKYLINE.wide / 2 - 7 * see.at[0], line - SKYLINE.line];
  ctx.drawImage(skyline(false), x, y);
  if (day <= 0) return;
  ctx.save();
  ctx.globalAlpha *= day;
  ctx.drawImage(skyline(true), x, y);
  ctx.restore();
}
const quad = (see, y, x0, x1, z0, z1) => [[x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]].map(see);
function room(ctx, see, day) {
  const [left, right] = [see.at[0] - 9, see.at[0] + 9];
  const tone = (night, light) => mixHex(night, light, day);
  // the wall with its windows
  const [, sill, k] = see([0, 0.55, WALL]);
  const [, foot] = see([0, 0, WALL]);
  form(ctx, (c) => c.rect(-40, sill, W + 80, foot - sill + 2), tone('#1a1558', '#5b4fae'), sh(0, sill - 4, 0, foot, tone('#3a3590', '#c9a8d8'), 0.6));
  form(ctx, (c) => c.rect(-40, sill - 0.035 * k, W + 80, 0.05 * k), tone('#3c3a9c', '#f2d3d6'));
  for (let i = Math.floor(left / 1.9); i * 1.9 < right; i++) {
    const [x] = see([i * 1.9, 0, WALL]);
    form(ctx, (c) => c.rect(x - 0.17 * k, -40, 0.34 * k, sill + 40), tone('#1c1660', '#6a5cba'), sh(x + 0.19 * k, 0, x - 0.05 * k, 0, tone('#4a48ac', '#ffd9c4'), 0.6), sh(x - 0.2 * k, 0, x, 0, tone('#0c0a3a', '#3d3288'), 0.7));
    form(ctx, (c) => c.rect(x + 0.95 * k - 5, -40, 10, sill + 40), tone('#1c1660', '#6a5cba'));
  }
  // the floor
  form(ctx, (c) => c.rect(-40, foot, W + 80, H + 80 - foot), tone('#15124c', '#4d419c'), sh(0, foot, 0, foot + 0.5 * (H - foot) + 40, tone('#332f8a', '#c4a0cc'), 0.5), sh(0, H + 40, 0, foot + 130, '#07072c', 0.9));
  // the light of the city falls through the windows onto the floor, as far as the table does not stand in its way
  for (let i = Math.floor(left / 1.9); i * 1.9 < right; i++) {
    const patch = [[i * 1.9 + 0.2, WALL - 0.15], [i * 1.9 + 1.7, WALL - 0.15], [i * 1.9 + 2, 2.45], [i * 1.9 + 0.5, 2.45]].map(([x, z]) => see([x, 0.001, z]));
    form(ctx, patch, rgba(tone('#6a5ac0', '#ffe2c4'), 0.42), sh(0, patch[2][1] + 4, 0, mix(patch[2][1], patch[0][1], 0.8), tone('#15124c', '#4d419c'), 0.85));
  }
}
function table(ctx, see, day) {
  const [left, right] = [see.at[0] - 9, see.at[0] + 9];
  const tone = (night, light) => mixHex(night, light, day);
  for (let i = Math.floor((left - 0.6) / 2.4); i * 2.4 + 0.6 < right; i++) for (const z of [REAR - 0.12, FRONT + 0.12]) { // its legs
    const [x, y0, k] = see([i * 2.4 + 0.6, TOP - THICK, z]);
    const [, y1] = see([0, 0, z]);
    form(ctx, (c) => c.rect(x - 0.045 * k, y0, 0.09 * k, y1 - y0), z > 2 ? '#0e0b3c' : '#120f46', sh(x + 0.05 * k, 0, x - 0.02 * k, 0, tone('#3a348c', '#a58ad0'), 0.6));
  }
  if (see.at[1] > TOP) {
    const top = quad(see, TOP, left, right, FRONT, REAR);
    const [far, near] = [top[0][1], top[2][1]];
    form(ctx, top, tone('#3f3390', '#d9a7a4'), sh(0, far - 2, 0, mix(far, near, 0.5), tone('#6f63c8', '#ffe6cc'), 0.75), sh(0, near + 10, 0, mix(far, near, 0.4), tone('#1d165a', '#8d63a4'), 0.8));
    for (let i = Math.floor(left / 1.48); i * 1.48 < right; i++) {
      const [a, b] = [see([i * 1.48 + 0.37, TOP, REAR]), see([i * 1.48 + 0.37, TOP, FRONT])];
      form(ctx, limb([a.slice(0, 2), b.slice(0, 2)], [1.2, 2.2], 4), rgba('#150f4a', 0.5));
    }
  } else {
    form(ctx, quad(see, TOP - THICK, left, right, FRONT, REAR), '#0b0936');
  }
}
/** Its golden edge: once the sign that hung in the wall */
function edge(ctx, see) {
  const [y0, y1] = [see([0, TOP, FRONT])[1], see([0, TOP - THICK, FRONT])[1]];
  form(ctx, (c) => c.rect(-40, y0, W + 80, y1 - y0), P.g3, sh(0, y1 + 8, 0, mix(y0, y1, 0.2), '#7a4530', 0.85), sh(0, y0 - 6, 0, mix(y0, y1, 0.5), '#fff3c0', 0.9));
  form(ctx, (c) => c.rect(-40, y1, W + 80, 26), null, sh(0, y1, 0, y1 + 26, '#050524', 0.85));
}

/** 4.19 to 4.21. bare = without the yellow folder, only its shadow */
function nightShift(ctx, t, s, bare = false) {
  const p = tablePlan(s);
  const see = tableCamera(t, p);
  const day = dayAt(t, p);
  outside(ctx, see, t, p, day);
  room(ctx, see, day);
  const above = see.at[1] > TOP;
  const middle = Math.round(see.at[0] / SPACE);
  const all = Array.from({ length: 9 }, (_, i) => middle - 4 + i);
  if (!above) { // from below: what stands on the table is hidden by its edge
    ctx.save();
    ctx.beginPath();
    ctx.rect(-40, -40, W + 80, see([0, TOP, FRONT])[1] + 42);
    ctx.clip();
    for (const n of all) if (!folderAt(n, t, p).air) drawFolder(ctx, see, t, p, n, day);
    disc(ctx, see, t, p);
    ctx.restore();
  }
  table(ctx, see, day);
  if (above) {
    shadowOfDisc(ctx, see, t, p, day);
    for (const n of all) if (!folderAt(n, t, p).air) drawFolder(ctx, see, t, p, n, day);
    disc(ctx, see, t, p);
  }
  edge(ctx, see);
  for (const n of [0, YOURS]) if (Math.abs(n * SPACE - see.at[0]) < 3 && folderAt(n, t, p).air) drawFolder(ctx, see, t, p, n, day, bare && n === YOURS);
}
export const onAndOn = (ctx, t, s) => nightShift(ctx, t, s);

/** The camera flies up to the golden sign until there is nothing but gold, the sign slides down, and its upper edge is the edge of the table */
export const signIsTable = {
  k: 'fn', lead: 0.36, dur: 1.12,
  fn(ctx, u, before, after) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [FULL, LARGE] = [0.46, 3.6];
    const half = 0.2848 * SIGN_AT.wide * LARGE; // half its height when it fills the picture
    const line = 330 + (1500 * (1.32 - TOP)) / FRONT; // the edge of the table on the screen
    const size = LARGE ** s2(lin(0, FULL, u));
    const down = s2(lin(FULL - 0.06, 1, u));
    const x = mix(SIGN_AT.x, W / 2, (size - 1) / (LARGE - 1));
    const y = mix(mix(SIGN_AT.y, 552, s2(lin(0, FULL, u))), line + half, down);
    if (u < FULL) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(size, size);
      ctx.translate(-SIGN_AT.x, -SIGN_AT.y);
      before(ctx);
      ctx.restore();
      return;
    }
    after(ctx);
    ctx.save();
    ctx.globalAlpha *= 1 - s2(lin(0.86, 1, u));
    yesSign(ctx, x, y, SIGN_AT.wide * size);
    const night = s2(lin(FULL, 0.84, u));
    form(ctx, (c) => c.rect(-40, y - half + mix(60, 40, down), W + 80, 2 * half + 200), rgba('#0b0936', 0.97 * night)); // below the edge it gets dark
    ctx.restore();
  },
};

/**
 * For the way into the next picture. folder = the outline of your folder on the screen · edge = between which heights the golden edge of the table runs
 * around(ctx) = the picture without your folder · name(ctx) = the label with your name, just where it lies on the cover
 */
export function underTheTable(t, s) {
  const p = tablePlan(s);
  const see = tableCamera(t, p);
  const { where } = folderAt(YOURS, t, p);
  const corners = [[-1, -1], [-1, 1], [1, 1], [1, -1]].flatMap(([a, r]) => [-1, 1].map((u) => see(where.put([a * COVER.long, u * COVER.thick, r * COVER.wide]))));
  return {
    folder: outline(corners),
    edge: [see([0, TOP, FRONT])[1], see([0, TOP - THICK, FRONT])[1]],
    around: (ctx) => nightShift(ctx, t, s, true),
    name: (ctx) => onCover(ctx, (a, r) => see(where.put([a, COVER.thick, r])), ...LABEL, yourName),
  };
}
