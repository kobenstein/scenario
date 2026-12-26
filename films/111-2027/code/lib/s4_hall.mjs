// 4.04 and 4.05 · A department in Tokyo at night: more than two hundred desks, and at every one sits a machine. One take from the box for complaints to the shoe rack at the other end.
// One hall for all of it, in metres: x to the right, y up, z along the hall. The box stands at (0, 0), the first row of desks behind it, the left side is glass.
import {
  art, canvas, circlePts, clamp, form, freeze, glide, H, halo, limb, lin, memo, mix, mixHex, orb, P, prng, rgba, s2, scaled, sh, type, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';
import { spin, turbine } from './machine.mjs';
import { beam, complaintBox, note, office } from './office.mjs';
import { bouquet, filmInTheBlossom, flowers, head, HEART, inHeart } from './s4_bouquet.mjs';
import { box, onFace } from './solid.mjs';

export const HALL = { side: 16.6, high: 7.9, first: 3.2, every: 1.9, rows: 14, columns: 16, apart: 1.95, wall: 33.4, back: -14 };
const rowAt = (row) => HALL.first + row * HALL.every;
const columnAt = (column) => (column - (HALL.columns - 1) / 2) * HALL.apart;
const FLOWERS = 0.0019; // metres per unit of the bouquet

// ── Tokyo ──
/** The city from the office of the hook as a flat picture: its horizon lies `line` px below the upper edge, its middle in the middle, px of a lens with 1250 px. TOKYO stands 184 px left of the middle, the tower 132 px right of it. */
export const CITY = { wide: 2600, high: 900, line: 620 };
export const cityPicture = () => memo('Tokyo as a picture', () => {
  const [picture, c] = canvas(CITY.wide, CITY.high);
  office(c, eye({ at: [2.35, 3, 14.9], f: 1250, cx: CITY.wide / 2, cy: CITY.line }), 0);
  return freeze(picture);
});
/** The city far away in the direction `towards` (radians, 0 = straight ahead along the hall) */
function city(ctx, see, towards) {
  const aside = towards - see.yaw;
  if (Math.abs(aside) > 1.25) return;
  const [, line] = see([see.at[0] + 4000 * Math.sin(see.yaw), see.at[1], see.at[2] + 4000 * Math.cos(see.yaw)]);
  const size = see.f / 1250;
  ctx.drawImage(cityPicture(), W / 2 + see.f * Math.tan(aside) - (CITY.wide / 2) * size, line - CITY.line * size, CITY.wide * size, CITY.high * size);
}

// ── flat pieces that may reach past the lens ──
const cut = (see, points, near = 0.25) => {
  const rest = [];
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length];
    const [da, db] = [see(a)[3], see(b)[3]];
    if (da >= near) rest.push(a);
    if (da >= near !== db >= near) rest.push(a.map((value, axis) => mix(value, b[axis], (near - da) / (db - da))));
  });
  return rest.map((point) => see(point));
};
const flat = (ctx, see, points, colour, ...steps) => {
  const area = cut(see, points);
  if (area.length > 2) form(ctx, area, colour, ...steps);
  return area;
};
/** The same camera, but without vanishing lines, for a small thing round `middle`: so the faces of the box and what is fixed on them fit together from every side */
export function parallel(see, middle) {
  const [x, y, k, deep] = see(middle);
  const axes = [0, 1, 2].map((axis) => {
    const [plus, minus] = [0.05, -0.05].map((step) => see(middle.map((value, i) => (i === axis ? value + step : value))));
    return [(plus[0] - minus[0]) / 0.1, (plus[1] - minus[1]) / 0.1];
  });
  const own = (point) => [0, 1].map((side) => point.reduce((sum, value, axis) => sum + (value - middle[axis]) * axes[axis][side], side ? y : x)).concat(k, deep);
  return Object.assign(own, { at: see.at, yaw: see.yaw, pitch: see.pitch, roll: see.roll, f: see.f, near: see.near });
}

// ── the room ──
/** all 0..1 = all machines are on, that makes the whole hall brighter · nec, many 0..1 = the two lines of light on the wall at the end */
function room(ctx, see, { all, nec, many }) {
  const { side, high, wall, back } = HALL;
  const line = see([see.at[0] + 900 * Math.sin(see.yaw), see.at[1], see.at[2] + 900 * Math.cos(see.yaw)])[1];
  form(ctx, (c) => c.rect(-40, -40, W + 80, H + 80), '#0a0e3a');
  flat(ctx, see, [[-side, high, wall], [side, high, wall], [side, high, back], [-side, high, back]], mixHex('#10154a', '#1d2a78', all), sh(0, line - 420, 0, line - 40, '#0a0d38', 0.9));
  for (let z = wall - 2.4; z > see.at[2] + 1; z -= 3.8) for (const x of [-11.5, -5.8, 0, 5.8, 11.5]) flat(ctx, see, [[x - 1.1, high - 0.02, z], [x + 1.1, high - 0.02, z], [x + 1.1, high - 0.02, z - 0.55], [x - 1.1, high - 0.02, z - 0.55]], mixHex('#1b2168', '#2f6f9c', 0.7 * all));
  flat(ctx, see, [[-side, 0, wall], [side, 0, wall], [side, 0, back], [-side, 0, back]], mixHex('#1a2069', '#23408a', all), sh(0, H, 0, line + 60, '#0b0f42', 0.92));
  // the glass front on the left with the city behind it
  const glass = cut(see, [[-side, 0.5, back], [-side, 0.5, wall], [-side, 5.9, wall], [-side, 5.9, back]]);
  flat(ctx, see, [[-side, 0, back], [-side, 0, wall], [-side, high, wall], [-side, high, back]], '#141a5a');
  if (glass.length > 2) {
    ctx.save();
    ctx.beginPath();
    glass.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.clip();
    ctx.fillStyle = '#2b2a72';
    ctx.fillRect(-40, -40, W + 80, H + 80);
    city(ctx, see, -0.943);
    ctx.restore();
    for (let z = back + 1.8; z < wall; z += 3.2) flat(ctx, see, [[-side, 0.5, z - 0.07], [-side, 0.5, z + 0.07], [-side, 5.9, z + 0.07], [-side, 5.9, z - 0.07]], '#10154f');
    flat(ctx, see, [[-side, 0.5, back], [-side, 0.5, wall], [-side + 0.28, 0.44, wall], [-side + 0.28, 0.44, back]], '#5d64c4');
  }
  flat(ctx, see, [[side, 0, back], [side, 0, wall], [side, high, wall], [side, high, back]], mixHex('#171c60', '#20387e', all), sh(W, 0, W * 0.72, 0, '#090d38', 0.8));
  // the wall at the end and what it says in light
  const end = flat(ctx, see, [[-side, 0, wall], [side, 0, wall], [side, high, wall], [-side, high, wall]], mixHex('#1d2374', '#2a4a94', all), sh(0, line - 260, 0, line + 30, '#121857', 0.75));
  if (end.length < 3) return;
  const to = ([out, up, right]) => see([right, up, wall - out]);
  if (nec > 0) {
    const [x, y, k] = to([0, 5.7, 0]);
    halo(ctx, x, y, 7.5 * k, P.c2, 0.62 * nec, { flat: 0.5, grain: 0.3 });
    onFace(ctx, to, [0, 4.84, 0], (c) => type(c, 'NEC', 0, 0, { size: 268, font: 'sans', weight: 800, sp: 14, align: 'center', color: mixHex('#28308a', '#effcff', nec), a: clamp(nec * 1.6) }));
  }
  if (many > 0) {
    const [x, y, k] = to([0, 3.7, 0]);
    halo(ctx, x, y, 11 * k, P.c2, 0.5 * many, { flat: 0.24, grain: 0.3 });
    onFace(ctx, to, [0, 3.18, 0], (c) => type(c, 'MORE THAN 200 EMPLOYEES', 0, 0, { size: 143, font: 'sans', weight: 800, sp: 2, align: 'center', color: mixHex('#28308a', '#b9f3ff', many), a: clamp(many * 1.6) }));
  }
}

// ── the desks ──
/** A machine as a small picture for the far rows, dark or lit */
const farDisc = (lit) => art(`disc of the far rows ${lit}`, 320, 320, (c) => turbine(c, 160, 160, 82, { turn: 0.4, blur: lit ? 0.4 : 0, lit: lit ? 1 : 0.02, glow: lit ? 0.9 : 0 }), 1.2);
/** One machine on its stand. All of them look towards the box. */
function machine(ctx, see, t, x, z, i, on) {
  const [cx, cy, k, deep] = see([x, 1.22, z]);
  const r = 0.41 * k;
  if (deep < 0.5 || cx < -2 * r || cx > W + 2 * r || cy < -2 * r || cy > H + 2 * r) return;
  const near = lin(0.5, 1, deep); // beside the lens it leaves softly
  const angled = Math.abs(see.yaw) >= 0.03; // seen at an angle it is an ellipse, and its housing goes back from us
  const [ax, ay] = angled ? [see([x + 0.41, 1.22, z])[0] - cx, see([x + 0.41, 1.22, z])[1] - cy] : [r, 0];
  const own = lin(42, 56, r); // the picture for the far rows changes over to the machine itself
  if (own < 1) {
    const size = (320 / 82) * r;
    ctx.save();
    ctx.globalAlpha *= near;
    ctx.transform(ax / r, ay / r, 0, 1, cx, cy);
    if (on < 1) ctx.drawImage(farDisc(0), -size / 2, -size / 2, size, size);
    if (on > 0) { ctx.globalAlpha *= on; ctx.drawImage(farDisc(1), -size / 2, -size / 2, size, size); }
    ctx.restore();
    if (own <= 0) return;
  }
  ctx.save();
  ctx.globalAlpha *= near * own;
  const [bx, by] = see([x, 0.77, z]);
  const metal = mixHex('#0f1448', '#2a3a92', on);
  form(ctx, (c) => c.ellipse(bx, by, 0.2 * k, 0.2 * k * clamp((by - cy) / (0.45 * k) - 0.72, 0.05, 0.6), 0, 0, 7), metal, sh(bx - 0.2 * k, 0, bx, 0, mixHex(metal, P.c1, 0.5 * on), 0.7));
  form(ctx, (c) => c.rect(bx - 0.035 * k, cy, 0.07 * k, by - cy), metal);
  const turn = spin(t + (i % 7) * 0.7, -1000, 4.6 + 0.2 * (i % 5));
  const state = { turn: on > 0.02 ? turn : i, blur: 0.35 * on, lit: 0.04 + 0.96 * on, glow: 0.55 * on };
  if (!angled) turbine(ctx, cx, cy, r, state);
  else {
    const back = see([x, 1.22, z + 0.11])[0] - cx;
    ctx.transform(ax / r, ay / r, 0, 1, cx, cy);
    turbine(ctx, 0, 0, r, { ...state, deep: (back * r) / ax });
  }
  ctx.restore();
}
/** What lies on a desk close to the way of the camera: piles of paper, a cup that nobody needs, a plant */
function clutter(ctx, see, x, z, i, on) {
  const [, , k, deep] = see([x, 0.8, z]);
  if (deep < 0.42 || deep > 9) return;
  const random = prng(700 + 331 * i);
  random();
  const [chance, high, aside, second] = [random(), random(), random(), random()];
  const to = ([out, up, right]) => see([x + right, up, z - out]);
  const from = [z - see.at[2], see.at[1], see.at[0] - x];
  const lit = (dark, light) => mixHex(dark, light, 0.12 + 0.88 * on);
  ctx.save();
  ctx.globalAlpha *= lin(0.42, 0.85, deep);
  /** Sheets on top of each other, [left, right], [far, near], a little askew */
  const pile = (left, right, rear, front, sheets) => {
    let y = 0.76;
    for (let n = 0; n < sheets; n++) {
      const [thick, slip] = [0.012 + 0.016 * random(), 0.02 * (random() - 0.5)];
      box(ctx, to, from, [[rear + slip, front + slip], [y, y + thick], [left + slip, right + slip]], { out: lit('#1b2064', n % 2 ? '#8f98ea' : '#b9c0f8'), left: lit('#141952', '#6f78d2'), right: lit('#141952', '#6f78d2'), top: n < sheets - 1 ? null : [lit('#262c78', '#f1f0ff'), (q) => sh(q[1][0], q[1][1], q[0][0], q[0][1], lit('#1b2064', '#b9a8dc'), 0.5)] });
      y += thick;
    }
    if (k > 150) for (let n = 0; n < 4; n++) { // a few lines on the uppermost sheet
      const [a, b] = [to([mix(rear, front, 0.22 + 0.17 * n), y + 0.001, left + 0.035]), to([mix(rear, front, 0.22 + 0.17 * n), y + 0.001, mix(left, right, n === 3 ? 0.5 : 0.86)])];
      form(ctx, limb([a.slice(0, 2), b.slice(0, 2)], [0.0035 * k, 0.0035 * k], 2), lit('#1b2064', '#7a80d0'));
    }
  };
  if (high < 0.86) pile(0.5 + 0.1 * aside, 0.76 + 0.12 * aside, -0.18, 0.16 + 0.06 * second, 1 + Math.floor(5 * high * high * 1.4));
  const [out, right] = [0.22 - 0.26 * second, -0.6 - 0.16 * aside];
  const [cx, cy] = to([out, 0.76, right]);
  if (chance < 0.4) { // cup
    const [tx, ty] = to([out, 0.86, right]);
    const wide = 0.048 * k;
    form(ctx, (c) => { c.moveTo(tx - wide, ty); c.lineTo(cx - wide * 0.82, cy); c.ellipse(cx, cy, wide * 0.82, wide * 0.24, 0, Math.PI, 0, true); c.lineTo(tx + wide, ty); c.closePath(); }, lit('#2a2560', chance < 0.2 ? '#a06ab8' : '#5fb7c9'), sh(cx + wide, 0, cx - wide * 0.3, 0, lit('#141040', '#3b2f6e'), 0.85), sh(cx - wide, 0, cx - wide * 0.55, 0, lit('#3a3378', '#e8dcff'), 0.7));
    form(ctx, (c) => c.ellipse(tx, ty, wide, Math.max(1, wide * clamp((see.at[1] - 0.86) / deep, 0.08, 0.5)), 0, 0, 7), lit('#3a3378', '#e8dcff'), sh(tx + wide, 0, tx - wide, 0, lit('#141040', '#5a3f8e'), 0.6));
  } else if (chance < 0.62) { // plant
    const s = 0.24 * k;
    form(ctx, [[cx - 0.24 * s, cy - 0.42 * s], [cx + 0.24 * s, cy - 0.42 * s], [cx + 0.18 * s, cy], [cx - 0.18 * s, cy]], lit('#241c50', '#c77b5e'), sh(cx + 0.24 * s, 0, cx - 0.1 * s, 0, lit('#120d38', '#6a3a4e'), 0.8));
    for (let n = 0; n < 9; n++) { const a = -Math.PI / 2 + (n - 4) * 0.33; const long = 0.75 + 0.35 * ((n * 7) % 3) / 2; form(ctx, limb([[cx, cy - 0.4 * s], [cx + 0.3 * s * Math.cos(a), cy - 0.45 * s + 0.4 * s * Math.sin(a) * long], [cx + 0.62 * s * Math.cos(a), cy - 0.4 * s + 0.72 * s * Math.sin(a) * long]], [0.03 * s, 0.09 * s, 0.01 * s], 10), lit('#10204c', n % 2 ? '#3f9a86' : '#2a7a78')); }
  } else if (chance < 0.86) pile(right - 0.14, right + 0.12, -0.14, 0.18, 1 + Math.floor(3 * second));
  ctx.restore();
}
/** One row: a long table with a machine every two metres. on(column) 0..1 */
function tableRow(ctx, see, t, row, on) {
  const z = rowAt(row);
  const [front, rear] = [z - 0.42, z + 0.42];
  const away = see([see.at[0], 0.76, z])[3];
  if (away < -2) return;
  const wide = 15.8;
  const here = clamp((see.at[0] + away * Math.tan(see.yaw)) / HALL.apart + 7.5, 0, 15);
  const near = [Math.floor(here), Math.ceil(here)].reduce((sum, column) => sum + on(column) / 2, 0); // how bright this row is where we look
  const top = flat(ctx, see, [[-wide, 0.76, rear], [wide, 0.76, rear], [wide, 0.76, front], [-wide, 0.76, front]], mixHex('#12174f', '#4b55bd', 0.92 * near));
  if (top.length < 3) return;
  const [, edge] = see([see.at[0] + away * Math.tan(see.yaw), 0.76, front]);
  const steady = Math.abs(see.yaw) < 0.03 && see([0, 0.76, front])[3] > 0.25;
  if (steady) form(ctx, top, null, sh(0, edge, 0, see([0, 0.76, rear])[1], mixHex('#1c2264', '#8d9bf0', near), 0.75));
  for (let column = 0; column < HALL.columns; column++) { // pools of light under the machines
    const lit = on(column);
    const [x, y, k, deep] = see([columnAt(column), 0.76, z - 0.05]);
    if (lit <= 0.02 || deep < 0.6 || x < -k || x > W + k || k < 60) continue;
    halo(ctx, x, y, 0.78 * k, P.c2, 0.62 * lit, { flat: clamp((see.at[1] - 0.76) / deep, 0.06, 0.6), grain: 0.25 });
  }
  flat(ctx, see, [[-wide, 0.76, front], [wide, 0.76, front], [wide, 0.69, front], [-wide, 0.69, front]], mixHex('#1f2570', '#9aa6f4', 0.85 * near));
  flat(ctx, see, [[-wide, 0.69, front + 0.06], [wide, 0.69, front + 0.06], [wide, 0, front + 0.06], [-wide, 0, front + 0.06]], mixHex('#0c1144', '#262d86', near), steady ? sh(0, see([0, 0, front])[1], 0, see([0, 0.69, front])[1], '#0a0e3c', 0.9) : null);
  for (let column = 0; column < HALL.columns; column++) {
    const [x, i, lit] = [columnAt(column), row * HALL.columns + column, on(column)];
    if (away < 9 && Math.abs(x - see.at[0]) < 5.2) clutter(ctx, see, x, z, i, lit);
    machine(ctx, see, t, x, z, i, lit);
  }
}

// ── the shoe rack at the entrance ──
const RACK = { wide: 3.9, high: 1.56, deep: 0.36, z: 32.4, across: 8, up: 4, from: 0.16 };
const SPOT = [0.85, 2.7, 29.1]; // the lamp in front of it: x, y, z
const PEOPLE = { text: '0 PEOPLE', style: { size: 66, font: 'sans', weight: 800, sp: 1.5 }, front: 0.4, rear: 0.19 }; // in cm · front, rear of the thick letters in metres before the back of the rack
/** The letters of that line one by one: [letter, where its middle stands, in metres] */
const lettersOnRack = (ctx) => memo('letters on the shoe rack', () => {
  const { text, style } = PEOPLE;
  const all = widthOf(ctx, text, style) - style.sp;
  return [...text].map((letter, i) => [letter, (widthOf(ctx, text.slice(0, i), style) + (widthOf(ctx, letter, style) - style.sp - all) / 2) / 100]).filter(([letter]) => letter !== ' ');
});
/** on 0..1 = the lamp in front of it, zero 0..1 = the line of letters that stands on it, mirror = its reflection in the floor */
function rack(ctx, see, t, { on, zero, mirror = false }) {
  const { wide, high, deep, z, across, up, from } = RACK;
  const to = ([out, y, right]) => see([right, mirror ? -y : y, z - out]);
  const lens = [z - see.at[2], mirror ? -see.at[1] : see.at[1], see.at[0]];
  const wood = (dark, lit) => mixHex(dark, lit, on);
  const [px, py, k] = to([deep, high * 0.6, 0]);
  if (k < 24) return;
  if (!mirror) halo(ctx, px, py, 4.6 * k, '#ff9f55', 0.62 * on, { flat: 0.7, grain: 0.18 });
  const half = wide / 2;
  const [lx, ly] = to([deep, 1.4, SPOT[0]]);
  const across1 = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const face = (points, colour, ...steps) => { const q = points.map(to); form(ctx, q, colour, ...steps.map((step) => step(q))); };
  const down = (colour, alpha) => (q) => sh(...across1(q[0], q[1]), ...across1(q[2], q[3]), colour, alpha); // a shadow from its upper edge
  box(ctx, to, lens, [[0, deep], [0, high], [-half, half]], { out: [wood('#141648', '#7c4536'), () => orb(lx, ly, 2.1 * k, '#e8a266', 0.9 * on)], left: [wood('#101242', '#4b2739'), down(wood('#0c0e38', '#2a1534'), 0.7)], right: wood('#101242', '#5a3038') });
  const [cw, ch, board] = [(wide - 0.06) / across, (high - from - 0.05) / up, 0.028];
  const [f, g] = [deep, 0.03]; // the front and the back of a compartment
  const reach = z - SPOT[2];
  /** Where the shadow of an edge at the front falls on the back */
  const behind = (value, lamp) => lamp + ((value - lamp) * (reach - g)) / (reach - f);
  for (let row = 0; row < up; row++) for (let column = 0; column < across; column++) { // empty, every one of them. The lamp shines in as far as the boards let it
    const [l, r] = [-half + 0.03 + column * cw + board, -half + 0.03 + (column + 1) * cw - board];
    const [b, h] = [from + row * ch + board, from + (row + 1) * ch - board];
    const [ll, lr, lh] = [clamp(behind(l, SPOT[0]), l, r), clamp(behind(r, SPOT[0]), l, r), clamp(behind(h, SPOT[1]), b, h)];
    face([[f, h, l], [f, h, r], [f, b, r], [f, b, l]], wood('#0a0b30', '#2a1534'));
    face([[g, b, r], [g, b, l], [g, h, l], [g, h, r]], wood('#0d0f3a', '#371c36'), down(wood('#0d0f3a', '#a8623f'), 0.8 * lin(0, 0.05, lr - ll))); // the lit board shines up at the back
    if (h > lens[1]) face([[f, h, l], [f, h, r], [g, h, r], [g, h, l]], wood('#0b0c34', '#2f1833'));
    if (b < lens[1]) {
      face([[g, b, l], [g, b, r], [f, b, r], [f, b, l]], wood('#15174e', '#5e3340'));
      if (on > 0) face([[g, b, ll], [g, b, lr], [f, b, r], [f, b, l]], wood('#15174e', '#e6a468'), down(wood('#15174e', '#b26c48'), 0.7));
    }
    for (const [edge, seen, lit] of [[l, l > lens[2], l < SPOT[0]], [r, r < lens[2], r > SPOT[0]]]) {
      if (!seen) continue;
      face([[g, h, edge], [f, h, edge], [f, b, edge], [g, b, edge]], wood('#11134a', '#4b2739'));
      if (lit && on > 0 && !mirror) face([[g, lh, edge], [f, h, edge], [f, b, edge], [g, b, edge]], wood('#11134a', '#cd8751'), (q) => sh(...across1(q[0], q[3]), ...across1(q[1], q[2]), wood('#11134a', '#8a4c3c'), 0.7));
    }
    if (!mirror) face([[f + 0.004, b - board * 0.7, (l + r) / 2 - 0.055], [f + 0.004, b - board * 0.7, (l + r) / 2 + 0.055], [f + 0.004, b - board * 2, (l + r) / 2 + 0.055], [f + 0.004, b - board * 2, (l + r) / 2 - 0.055]], wood('#23276e', '#ffe6bd')); // a small sign for a name under every compartment, all of them blank
  }
  box(ctx, to, lens, [[-0.02, deep + 0.05], [high, high + 0.06], [-half - 0.05, half + 0.05]], { out: [wood('#1c1f62', '#c98652'), () => orb(lx, ly, 2 * k, '#ffd092', 0.9 * on)], left: wood('#12144a', '#5a3038'), top: wood('#23276e', '#f2bd84'), bottom: wood('#0d0f3a', '#5a3038') });
  if (mirror) return;
  // a spider has moved in, in the second compartment of the uppermost row
  const [wl, wt] = [-half + 0.03 + cw + board, from + up * ch - board];
  const line = Math.max(0.8, 0.003 * k);
  const web = (a, long) => to([deep * 0.8, wt - long * Math.sin(a), wl + long * Math.cos(a)]).slice(0, 2);
  for (let n = 0; n < 5; n++) form(ctx, limb([web(0, 0), web((n / 4) * (Math.PI / 2), 0.2)], [line, line], 2), rgba('#ffe9cf', 0.6 * on));
  for (const ring of [0.07, 0.12, 0.17]) form(ctx, limb(Array.from({ length: 9 }, (_, n) => web((n / 8) * (Math.PI / 2), ring * (n % 2 ? 0.93 : 1))), Array(9).fill(0.9 * line), 24), rgba('#ffe9cf', 0.55 * on));
  const hang = 0.17 + 0.05 * Math.sin(1.5 * t);
  const [[sx0, sy0], [sx, sy, sk]] = [to([deep * 0.8, wt, wl + 0.25]), to([deep * 0.8, wt - hang, wl + 0.25])];
  form(ctx, limb([[sx0, sy0], [sx, sy]], [line, line], 2), rgba('#ffe9cf', 0.7 * on));
  form(ctx, circlePts(sx, sy, 0.017 * sk, 14), wood('#0a0b30', '#1a0f2c'));
  for (const side of [-1, 1]) for (let n = 0; n < 4; n++) form(ctx, limb([[sx, sy], [sx + side * 0.026 * sk, sy + (n - 2) * 0.012 * sk], [sx + side * 0.036 * sk, sy + (n - 0.9) * 0.016 * sk]], [1.3 * line, 1.1 * line, 0.8 * line], 8), wood('#0a0b30', '#1a0f2c'));
  if (zero <= 0) return;
  // 0 PEOPLE stands on the rack, cut out of thick wood, every letter in its own perspective
  const rise = 1 - (1 - clamp(zero)) ** 3;
  const LAYERS = Math.round(clamp(0.028 * k, 5, 14)); // the nearer, the finer
  for (let n = LAYERS; n >= 0; n--) for (const [letter, x] of lettersOnRack(ctx)) {
    const out = mix(PEOPLE.front, PEOPLE.rear, n / LAYERS);
    const own = parallel(see, [x, high + 0.3, z - out]);
    onFace(ctx, ([o, y, right]) => own([right, y, z - o]), [out, high + 0.06, x], (c) => {
      c.beginPath();
      c.rect(-40, -80, 80, 80.5);
      c.clip();
      type(c, letter, 0, PEOPLE.style.size * (1 - rise), { ...PEOPLE.style, sp: 0, align: 'center', color: n ? mixHex('#a85c3c', '#6e3838', n / LAYERS) : '#fff0d2' });
    });
  }
}
/** The umbrella stand beside it: it is empty too */
function entrance(ctx, see, on) {
  const lit = (dark, light) => mixHex(dark, light, on);
  const [x, y, k] = see([-2.42, 0, 32.2]);
  if (k < 40) return;
  const [, top] = see([-2.42, 0.62, 32.2]);
  const wide = 0.17 * k;
  form(ctx, (c) => { c.moveTo(x - wide, top); c.lineTo(x - wide * 0.86, y); c.ellipse(x, y, wide * 0.86, wide * 0.2, 0, Math.PI, 0, true); c.lineTo(x + wide, top); c.closePath(); }, lit('#171a55', '#3f7f94'), sh(x + wide, 0, x - wide * 0.4, 0, lit('#0d0f3a', '#173a5c'), 0.85), sh(x - wide, 0, x - wide * 0.5, 0, lit('#23276e', '#a8e6ea'), 0.6));
  form(ctx, (c) => c.ellipse(x, top, wide, wide * 0.23, 0, 0, 7), lit('#0a0c33', '#0f2440'));
}

// ── the take ──
export function hallPlan(s) {
  return { open: s.a, tokyo: s.w('Tokyo'), dropped: s.w('dropped'), part: s.w('part'), fly: s.r('4.05'), nec: s.w('NEC'), more: s.w('more than'), none: s.w('not one'), out: s.r('4.06') };
}
const ON_BOX = [0.02, 1.46, 0];
const facingBox = (yaw, away, pitch, target = ON_BOX) => [target[0] - away * Math.sin(yaw) * Math.cos(pitch), target[1] - away * Math.sin(pitch), target[2] - away * Math.cos(yaw) * Math.cos(pitch), yaw, pitch];
export function hallCamera(t, p) {
  const heart = [0, 1.26 - HEART.y * FLOWERS, 0];
  const [x, y, z, yaw, pitch] = glide(t, [
    [p.open - 0.6, facingBox(-0.62, 1.42, -0.03, heart)],
    [p.open + 0.8, facingBox(-0.61, 1.62, -0.03, heart)],
    [p.open + 2.75, facingBox(-0.6, 3.1, -0.045)],
    [p.part + 0.35, facingBox(-0.57, 2.95, -0.05)],
    [p.fly + 0.55, [1.62, 2.3, -0.75, -0.24, -0.11]],
    [p.fly + 1.35, [0.72, 1.62, 1.1, -0.04, -0.03]],
    [p.fly + 2.2, [0.05, 1.2, 3.6, 0, 0]],
    [p.more - 0.85, [0, 1.16, 7, 0, 0]],
    [p.more + 0.35, [0, 1.95, 10.2, 0, -0.03]],
    [p.more + 1.2, [0, 2.15, 12.8, 0, -0.035]],
    [p.none + 0.15, [0, 1.8, 25.4, 0, -0.03]],
    [p.none + 0.6, [-0.08, 1.52, 27.65, 0.05, -0.012]], // over the last desk, then a turn to the left and down in front of the rack
    [p.none + 1.08, [-1.42, 1.08, 29.35, 0.32, 0.09]],
    [p.out - 0.6, [-1.6, 1.03, 29.5, 0.35, 0.102]],
    [p.out + 0.7, [-1.74, 1, 29.72, 0.37, 0.11]],
  ]);
  return eye({ at: [x, y, z], yaw: Math.abs(yaw) < 1e-4 ? 0 : yaw, pitch, f: 1250, near: 0.05 });
}
/** The 0 of 0 PEOPLE on the screen: its middle and half its height */
export function zeroOnRack(ctx, t, s) {
  const { size } = PEOPLE.style;
  const [x, y, k] = hallCamera(t, hallPlan(s))([lettersOnRack(ctx)[0][1], RACK.high + 0.06 + 0.00364 * size, RACK.z - PEOPLE.front]);
  return { x, y, r: 0.00372 * size * k };
}
const onBox = (see) => parallel(see, [0, 0.95, 0]);
/** The large blossom on the screen, from which the real film disappears */
export const heartAt = (t, p) => {
  const [x, y, k] = onBox(hallCamera(t, p))([0, 1.26, 0]);
  return inHeart(x, y, FLOWERS * k);
};

/** Where a blossom is `dt` seconds after it has come loose, in units of the bouquet: it falls on the lid, hops to the side and over the edge */
function falling(flower, dt) {
  const g = 9.81 / FLOWERS;
  const side = flower.x === 0 ? 1 : Math.sign(flower.x);
  const lid = -0.42 * flower.r;
  let [x, y, vx, vy, left] = [flower.x, flower.y, side * (60 + 0.5 * Math.abs(flower.x)), 0, dt];
  for (let hop = 0; hop < 4; hop++) {
    const until = (-vy + Math.sqrt(vy * vy + 2 * g * Math.max(0, lid - y))) / g; // when it touches the lid
    if (left <= until || Math.abs(x + vx * until) > 285) return { dx: x + vx * left - flower.x, dy: y + vy * left + 0.5 * g * left * left - flower.y, spin: side * (1.2 * dt + 3.4 * dt * dt) };
    [x, y, left] = [x + vx * until, lid, left - until];
    vx = side * (540 + 90 * (flower.i % 3));
    vy = -(430 - 120 * hop + 30 * (flower.i % 4));
  }
  return { dx: x + vx * left - flower.x, dy: 1200, spin: 0 };
}
/** When a blossom lets go: one alone, and then all of them */
const loose = (flower, p) => (flower.i === 4 ? p.dropped - 0.04 : p.dropped + 0.24 + 0.032 * ((flower.i * 7) % 15) + (flower.i === 0 ? 0.12 : 0));

/** The box with its bouquet, and later the machine that pushes the next note in */
function boxScene(ctx, room, t, p) {
  const see = onBox(room);
  const [x, y, k, deep] = see([0, 1.26, 0]);
  if (deep < 0.5) return;
  complaintBox(ctx, see, { word: 1, lamp: 1 });
  const [l, r] = [see([-0.4, 1.24, -0.045]), see([0.4, 1.24, -0.045])]; // front edge of the slot
  const aboveSlot = (draw) => {
    ctx.save();
    ctx.beginPath();
    const slope = (r[1] - l[1]) / (r[0] - l[0]);
    ctx.moveTo(-60, l[1] + slope * (-60 - l[0])); ctx.lineTo(W + 60, l[1] + slope * (W + 60 - l[0])); ctx.lineTo(W + 60, -2000); ctx.lineTo(-60, -2000);
    ctx.clip();
    draw();
    ctx.restore();
  };
  const size = FLOWERS * k;
  const comes = p.part - 0.42;
  const [dx, dz] = [glide(t, [[comes - 0.1, 3.5], [comes + 0.52, 0.63]]), 0.13];
  const push = s2(lin(p.part + 0.12, p.part + 0.66, t));
  if (t > comes) { // it rolls up from the right with the next note at its rim
    const [mx, my, mk] = see([dx, 1.66, dz]);
    form(ctx, (c) => c.rect(mx - 0.03 * mk, my, 0.06 * mk, 1.8 * mk), '#1f2a7c', sh(mx - 0.03 * mk, 0, mx + 0.02 * mk, 0, '#8fb0ff', 0.6));
    const [ax, ay] = [see([dx + 0.41, 1.66, dz])[0] - mx, see([dx + 0.41, 1.66, dz])[1] - my];
    const back = see([dx, 1.66, dz + 0.12])[0] - mx;
    const radius = 0.41 * mk;
    ctx.save();
    ctx.transform(ax / radius, ay / radius, 0, 1, mx, my);
    turbine(ctx, 0, 0, radius, { turn: -2.2 * dx - 5 * push, blur: 0.25, lit: 1, glow: 0.7, deep: (back * radius) / ax });
    ctx.restore();
  }
  const drop = Math.max(0, t - p.dropped - 0.42);
  const lighter = Math.max(0, t - p.dropped - 0.1); // without their weight the stems spring up
  aboveSlot(() => bouquet(ctx, x, y, size, { t, wrapped: false, fallen: drop, turn: 0.03 * Math.exp(-3 * lighter) * Math.sin(15 * lighter), there: (flower) => t < loose(flower, p) }));
  if (t > comes && push < 1) aboveSlot(() => note(ctx, see, [dx - 0.5, mix(1.52, 1.05, push) + 0.012 * Math.sin(9 * t) * (1 - push), -0.02], [0.14, 0.012 * Math.sin(7 * t), 0], [0, -0.185, 0]));
  scaled(ctx, x, y, size, (c) => {
    for (const flower of flowers()) {
      const dt = t - loose(flower, p);
      if (dt < 0 || dt > 1.4) continue;
      const to = falling(flower, dt);
      if (flower.y + to.dy < 760) head(c, flower, t, to);
    }
  });
  beam(ctx, see, 0.9);
}

export function hall(ctx, t, s) {
  const p = hallPlan(s);
  const see = hallCamera(t, p);
  const wave = (row, column) => s2(lin(0, 0.4, t - p.more + 0.05 - 0.085 * Math.max(0, row - 4) - 0.022 * Math.abs(column - 7.5)));
  const coming = (row) => (row < 2 ? 1 : s2(lin(rowAt(row) - 6.6, rowAt(row) - 4.7, see.at[2])));
  const on = (row, column) => (row < 2 ? 1 : Math.max(coming(row), wave(row, column)));
  const all = s2(lin(p.more, p.more + 1.3, t));
  const lamp = s2(lin(p.none - 0.3, p.none + 0.2, t));
  const off = 1 - s2(lin(p.none - 0.8, p.none - 0.4, t)); // the letters on the wall go out before the rack gets its light
  room(ctx, see, { all: all * mix(0.3, 1, off), nec: off * s2(lin(p.nec - 0.06, p.nec + 0.34, t)), many: off * s2(lin(p.more - 0.04, p.more + 0.4, t)) });
  const reached = s2(lin(4.5, 10, see.at[2])); // far away it comes out of the dark
  if (reached > 0) {
    ctx.save();
    ctx.globalAlpha *= 0.3 * lamp * reached;
    rack(ctx, see, t, { on: lamp, zero: 0, mirror: true });
    ctx.restore();
    ctx.save();
    ctx.globalAlpha *= reached;
    entrance(ctx, see, lamp);
    rack(ctx, see, t, { on: lamp, zero: lin(p.none - 0.02, p.none + 0.3, t) });
    ctx.restore();
  }
  for (let row = HALL.rows - 1; row >= 0; row--) tableRow(ctx, see, t, row, (column) => on(row, column));
  if (see.at[2] < 0.6) boxScene(ctx, see, t, p);
}

/** The real film closes again, and it was only a blossom in the bouquet */
export const blossomCloses = {
  k: 'fn', lead: 0.12, dur: 0.84,
  fn(ctx, u, clip, after, t, s) {
    if (u === 0) return clip(ctx);
    if (u >= 1) return after(ctx);
    const next = { ...s, a: s.r('4.04') - 0.76, w: (phrase, nth = 0) => s.T.G(phrase, nth, s.r('4.04') - 1.5) };
    return filmInTheBlossom(ctx, heartAt(t, hallPlan(next)), 1 - s2(u), after, clip, { shown: 1 - lin(0.84, 1, u), face: [1126, 330] });
  },
};
