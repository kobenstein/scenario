// 1.32 to 1.34 · Clark walks into his ring, and the ring is the round window of his house. The machines crowd at his garden fence and race their engines, the candle behind the window does not care.
// They give up and shoot into the sky as planes, and one of them comes back and passes right over us: twelve windows, the fourth lights up.
import {
  art, blob, clamp, form, H, halo, limb, lin, memo, mix, P, plate, prng, rgba, s2, scaled, sh, W, xo,
} from '../../../../bausatz/index.mjs';
import { candlelight, clarksHouse, flicker, ROUND } from './clarks_house.mjs';
import { eye, place } from './eye.mjs';
import { turbine } from './machine.mjs';
import { smooth } from './passage.mjs';
import { plane } from './plane.mjs';
import { passing, passingEye } from './s1_april.mjs';
import { arcText, benchAt, benchBehind, benchTool, caliperPlan, clarkAtBench, clarkShrugs, helper } from './s1_caliper.mjs';
import { clarkS, turned } from './s1_teile.mjs';
import { onSheet, tint } from './sheet.mjs';
import { crown, firTree, hills } from './trees.mjs';

const TURN = 2 * Math.PI;
const F = 1500;
export const gardenPlan = (s) => {
  const w = (phrase, nth, from) => s.T.G(phrase, nth, s.r(from) - 0.1);
  return {
    from: s.r('1.32'), bed: w('bed', 0, '1.32'), something: w('something', 0, '1.32'), house: w('house', 0, '1.32'), none: w('none', 0, '1.32'), machines: w('machines', 0, '1.32'), speed: w('speed up', 0, '1.32'),
    every: s.r('1.33'), expects: w('expects', 0, '1.33'), fly: w('fly', 0, '1.33'), he: s.r('1.34'), hunch: w('hunch', 0, '1.34'), april: w('April', 0, '1.34'), end: s.r('1.35'),
  };
};

// ── the camera. It stands `back` metres in front of the house, high metres above the lawn, and the round window is at (x, y) on the screen ──
const NEAR = { back: F * ROUND.r / 300, high: 5.36, x: 750, y: 590 };
const YARD = { back: 22, high: 2.15, x: 1168, y: 352 };
const SKY = { back: 27, high: 2.3, x: 1080, y: 742 };
const between = (a, b, u) => ({ back: a.back * (b.back / a.back) ** u, high: mix(a.high, b.high, u), x: mix(a.x, b.x, u), y: mix(a.y, b.y, u) });
export const gardenEye = ({ back, high, x, y }) => {
  const k = F / back;
  return eye({ at: [ROUND.x - (x - W / 2) / k, high, -back], f: F, cy: y - k * (ROUND.y + high), near: 0.3 });
};
export function gardenCamera(t, p) {
  const away = smooth(p.from - 0.12, p.bed + 0.12, t);
  const up = smooth(p.every - 0.1, p.fly - 0.2, t);
  const drift = lin(p.bed, p.every, t);
  const yard = { ...YARD, back: YARD.back - 0.7 * drift, x: YARD.x + 10 * drift };
  const view = between(between(NEAR, yard, away), SKY, up);
  return { ...view, y: view.y + 790 * smooth(p.he - 0.6, p.hunch + 0.1, t) }; // and for the last picture it looks up into the sky
}

// ── the night round the house ──
const nightSky = () => memo('night over the garden', () => plate(W + 200, 2300, (x, y) => {
  const up = (2300 - y) / 1000;
  return clamp(1 - (up * (1.0 + 0.4 * Math.abs(x - 1060) / 1100)) ** 0.7);
}, [[0, '#080a2c'], [0.3, '#12124a'], [0.55, '#271f70'], [0.76, '#4c3593'], [0.9, '#7d4d9f'], [1, '#a9659c']], { grain: 0.26, seed: 132 }));
const stars = () => memo('stars over the garden', () => { const random = prng(1320); return Array.from({ length: 150 }, () => [random() * (W + 200) - 100, random() * 2100, 1 + 2.4 * random() ** 3, random() * 7]); });
export function sky(ctx, t, line) {
  ctx.fillStyle = '#080a2c';
  ctx.fillRect(-60, -60, W + 120, H + 120);
  ctx.drawImage(nightSky(), -100, line - 2300);
  for (const [x, up, size, phase] of stars()) {
    const y = line - 130 - up;
    if (y < -10 || y > H) continue;
    ctx.fillStyle = rgba(P.c0, Math.round((0.35 + 0.35 * Math.sin(t * 1.3 + phase)) * 20) / 20);
    ctx.beginPath();
    ctx.arc(x, y, size, 0, 7);
    ctx.fill();
  }
}
/** Draws something flat that stands at [x, 0, z] and faces us, in metres, y upwards negative */
function standing(ctx, see, [x, z], draw) {
  const [sx, sy, k, deep] = see([x, 0, z]);
  if (deep < 0.8) return;
  scaled(ctx, sx, sy, k, draw);
}
const FAR = 26; // px per metre of the picture with the hills
const beyond = () => art('hills behind the garden', 150 * FAR, 15 * FAR, (c) => {
  hills(c, 14 * FAR, 150 * FAR, [['#3a2f86', '#6b4c9c'], ['#2a2272', '#4a3a92']], 11);
  const random = prng(77);
  for (let x = 0; x < 150; x += 1.5 + 2.4 * random()) firTree(c, x * FAR, 14.3 * FAR, (4 + 5 * random()) * FAR, { seed: Math.floor(random() * 5), tone: '#1a1650', lit: '#4b45a0' });
}, 1);
const tree = () => art('oak beside the house', 1400, 1300, (c) => { // 100 px per metre, trunk at (640, 1260)
  c.translate(80, 60);
  form(c, (q) => blob(q, [[470, 1214, 1], [522, 1130], [530, 960], [508, 800], [600, 790], [604, 960], [612, 1130], [670, 1214, 1]]), '#1b1748', sh(690, 0, 560, 0, '#8a5468', 0.8));
  form(c, limb([[570, 860], [700, 740], [900, 700]], [26, 18, 9], 24), '#1b1748', sh(0, 800, 0, 720, '#8a5468', 0.5));
  form(c, limb([[550, 860], [420, 720], [260, 690]], [24, 17, 8], 24), '#1b1748');
  crown(c, 570, 470, 560, 420, ['#11113f', '#181a50', '#232a6c', '#453c7e', '#b8785c'], { seed: 6, count: 5200, size: 11, light: 0.5 });
}, 1);

const stripes = Array.from({ length: 19 }, (_, i) => -28 + 3 * i);
const STONES = [[-2.15, -1.2], [-2.2, -2.5], [-2.0, -3.8], [-1.7, -5.1], [-1.42, -6.4], [-1.25, -7.7], [-1.22, -9.0], [-1.28, -10.3], [-1.3, -11.6]];
function lawn(ctx, see, t, { cold, light }) {
  const line = see([0, 0, 1e4])[1];
  form(ctx, (c) => c.rect(-60, line - 2, W + 120, H + 80 - line), '#262a78', sh(0, line + 620, 0, line + 60, '#101142', 0.9), sh(0, line - 4, 0, line + 60, '#3d3a94', 0.8));
  form(ctx, (c) => { // mown in stripes
    for (const x of stripes) {
      const corners = [[x, 0, 8], [x + 1.5, 0, 8], [x + 1.5, 0, see.at[2] + 1.6], [x, 0, see.at[2] + 1.6]].map(see);
      corners.forEach(([px, py], i) => c[i ? 'lineTo' : 'moveTo'](px, py));
      c.closePath();
    }
  }, rgba('#4249a4', 0.22));
  const [x, y, k] = see([0.2, 0, -3.6]);
  halo(ctx, x, y, 9.5 * k, '#ff9b4a', 0.62 * light, { flat: 0.2, grain: 0.6 });
  halo(ctx, x, y - 0.1 * k, 4.6 * k, '#ffca80', 0.42 * light, { flat: 0.17, grain: 0.6 });
  for (const [sx, sz] of STONES) {
    const [px, py, pk, deep] = see([sx, 0, sz]);
    if (deep < 1) continue;
    const near = clamp(1 - (-sz - 1) / 10);
    const high = pk * 0.42 * (see.at[1] / deep) + 1;
    form(ctx, (c) => c.ellipse(px, py + 0.05 * pk, 0.56 * pk, high, 0, 0, TURN), '#14144a');
    form(ctx, (c) => c.ellipse(px, py, 0.55 * pk, high, 0, 0, TURN), '#5a589f', sh(px + 0.6 * pk, 0, px - 0.2 * pk, 0, '#2b2a6e', 0.8), near > 0 && sh(0, py - high * 1.3, 0, py + high * 0.6, '#ffb873', 0.8 * near * light), cold > 0.02 && sh(0, py + 1.4 * high, 0, py - 0.4 * high, '#3cc8e0', 0.6 * cold));
  }
  return line;
}

// ── the fence ──
const FENCE = -12;
const GATE = { left: -2.6, right: 0 };
/** shut 0 … 1 = how far the gate has swung to, shake(x) = how far the top of the picket at x leans, in metres */
function fence(ctx, see, { shut, cold, light, shake }) {
  const pickets = [];
  const rails = [];
  const put = (x, z, lean) => { const deep = z - see.at[2]; if (deep > 1.1) pickets.push([x, z, lean]); };
  for (let x = GATE.left - 0.13; x > -17; x -= 0.27) put(x, FENCE, shake(x));
  for (let x = GATE.right + 0.13; x < 15; x += 0.27) put(x, FENCE, shake(x));
  const swing = 1.45 * (1 - shut);
  const wing = (hinge, way) => Array.from({ length: 5 }, (_, i) => { const far = 0.13 + i * 0.265; return [hinge + way * far * Math.cos(swing), FENCE + far * Math.sin(swing)]; });
  const wings = [wing(GATE.left, 1), wing(GATE.right, -1)];
  for (const list of wings) for (const [x, z] of list) put(x, z, shake(x));
  if (FENCE - see.at[2] > 1.1) {
    rails.push([[-17, FENCE], [GATE.left, FENCE]], [[GATE.right, FENCE], [15, FENCE]]);
    for (const list of wings) rails.push([list[0], list.at(-1)]);
  }
  const quad = (c, corners) => { corners.map(see).forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.closePath(); };
  const [, foot, k] = see([0, 0, FENCE]);
  if (!pickets.length) return;
  const shades = [sh(0, foot + 0.1 * k, 0, foot - 0.7 * k, '#1a1a56', 0.85), cold > 0.02 && sh(0, foot - 0.1 * k, 0, foot - 1.15 * k, '#7fe9f6', 0.95 * cold)];
  form(ctx, (c) => { for (const [[ax, az], [bx, bz]] of rails) for (const high of [0.34, 0.88]) quad(c, [[ax, high, az], [bx, high, bz], [bx, high + 0.11, bz], [ax, high + 0.11, az]]); }, '#3f3d8f', ...shades);
  form(ctx, (c) => { for (const [x, z, lean] of pickets) quad(c, [[x - 0.075, 0, z], [x + 0.075, 0, z], [x + 0.075 + lean * 0.9, 1.12, z], [x + lean, 1.27, z], [x - 0.075 + lean * 0.9, 1.12, z]]); }, '#7f7ec8', ...shades);
  form(ctx, (c) => { for (const [x, z, lean] of pickets) quad(c, [[x - 0.09 + lean * 0.9, 1.12, z], [x + lean, 1.29, z], [x + 0.09 + lean * 0.9, 1.12, z], [x + lean, 1.235, z]]); }, rgba('#ffc68a', 0.55 * light)); // the tips catch the light of the window
}

// ── the machines ──
// x and z = where it stands in the end, r in metres, from = the side it rolls in from, late = seconds after the first one, way = where it flies [right, up, away]
const CROWD = [
  { x: -5.9, z: -13.1, r: 0.82, from: -1, late: 0.0, way: [-0.62, 0.4, 0.7] },
  { x: 1.7, z: -12.95, r: 0.74, from: 1, late: 0.32, way: [0.52, 0.46, 0.72] },
  { x: -3.0, z: -12.85, r: 0.78, from: -1, late: 0.62, way: [-0.46, 0.5, 0.73] },
  { x: -0.55, z: -13.0, r: 0.7, from: 1, late: 0.86, way: [0.36, 0.55, 0.75] }, // past the window on its right side, he stays in sight
  { x: 3.6, z: -13.4, r: 0.9, from: 1, late: 1.1, way: [0.66, 0.36, 0.66] },
  { x: -4.5, z: -14.7, r: 0.76, from: -1, late: 1.3, way: [-0.42, 0.5, 0.74] },
  { x: -1.75, z: -14.6, r: 0.88, from: -1, late: 1.55, way: [-0.2, 0.56, 0.8] }, // and this one on its left side
  { x: 0.9, z: -15.0, r: 0.8, from: 1, late: 1.75, way: [0.22, 0.62, 0.75] },
  { x: -3.3, z: -16.4, r: 0.92, from: -1, late: 2.0, way: [-0.3, 0.38, 0.88] },
];
/** Where machine i is, how fast it turns, and how far it has become a plane */
function machineAt(i, t, p) {
  const { x, z, r, from, late, way } = CROWD[i];
  const start = p.bed + 0.1 + late;
  const comes = xo(lin(start, start + 1.15, t));
  const bump = Math.exp(-5 * Math.max(0, t - start - 0.75)) * Math.sin(16 * Math.max(0, t - start - 0.75)) * 0.09;
  const rev = lin(p.none + 0.05 * i, p.speed + 0.2, t); // 0 … 1: it races its engine
  const go = p.every + 0.12 + 0.125 * ((i * 4) % 9);
  const crouch = s2(lin(go - 0.18, go + 0.04, t)) * (1 - s2(lin(go + 0.04, go + 0.16, t)));
  const s = Math.max(0, t - go - 0.05);
  const far = 7 * s + 24 * s * s;
  const push = Math.max(0, Math.sin(t * (2.2 + 0.23 * i) + i * 1.9)) ** 3 * (0.3 + 0.7 * rev) * comes * (s > 0 ? 0 : 1);
  const hop = Math.abs(Math.sin(t * (9 + i * 0.7) + i)) * 0.05 * rev * (s > 0 ? 0 : 1);
  const path = (distance) => [mix(x + from * 9.5, x, comes) + from * bump + way[0] * distance, r * (1 - 0.2 * crouch) + hop + way[1] * distance, z + 0.26 * push + way[2] * distance];
  const turn = -from * ((9.5 * comes) / r) + turned(t, [[start + 0.9, 0], [p.none + 0.05 * i, 2.4 * from], [p.speed + 0.2, 34 * from]]);
  return { at: path(far), path, far, s, r, turn, rev, push, crouch, there: comes, way, go };
}

/** One machine on the ground or on its way up */
function machine(ctx, see, i, t, p) {
  const m = machineAt(i, t, p);
  if (m.there <= 0) return;
  const [x, y, k, deep] = see(m.at);
  if (deep < 1.2) return;
  const r = m.r * k;
  const flat = 1 - 0.16 * m.crouch;
  if (m.s <= 0) {
    const [gx, gy] = see([m.at[0], 0, m.at[2]]);
    halo(ctx, gx, gy, 2.1 * r, '#2fc4e0', 0.5 + 0.3 * m.rev, { flat: 0.2, grain: 0.6 });
    form(ctx, (c) => c.ellipse(gx, gy + 0.02 * k, 0.62 * r, 0.1 * r, 0, 0, TURN), rgba('#0a0a30', 0.6));
    if (m.rev > 0.25) { // it throws up grass
      const random = prng(900 + i);
      form(ctx, (c) => {
        for (let n = 0; n < 12; n++) {
          const [speed, high, phase, size] = [0.8 + 1.4 * random(), 0.35 + 0.75 * random(), random(), 0.02 + 0.03 * random()];
          const u = (t * 2.1 + phase) % 1;
          const side = -CROWD[i].from;
          const [px, py] = [gx + side * (0.25 + speed * u) * k, gy - high * 4 * u * (1 - u) * k * m.rev];
          const s = size * k * (1 - 0.5 * u);
          c.moveTo(px + s, py);
          c.ellipse(px, py, s, 0.55 * s, u * 5, 0, TURN);
        }
      }, '#2f6f9e', sh(0, gy + 0.1 * k, 0, gy - 0.6 * k, '#8ff0fb', 0.7));
    }
  }
  const grown = s2(lin(0.12, 0.75, m.s)); // the plane unfolds out of the disc
  if (m.s > 0) trail(ctx, see, m);
  if (grown > 0 && 8 * k > 9) {
    const [wx, wy, wz] = m.way;
    plane(ctx, see, place({ at: m.at, heading: Math.atan2(wz, wx), climb: Math.atan2(wy, Math.hypot(wx, wz)) * 0.8, bank: 0.5 * wx + 0.25 * Math.sin(m.s * 2 + i), size: mix(0.03, 0.21, grown) }), { t, lit: 1, bright: 0.35 });
  }
  const disc = 1 - s2(lin(0.3, 0.8, m.s));
  if (disc > 0.02) turbine(ctx, x, y, r * mix(0.6, 1, disc), { turn: m.turn, blur: 0.32 + 0.6 * m.rev, lit: mix(0.55, 1, m.rev) * disc, squash: flat, lean: Math.PI / 2, deep: 0.16 * r, glow: 0.35 + 0.5 * m.rev });
  if (m.s > 0) halo(ctx, x, y, Math.max(7, r * (1.3 + 1.6 * (1 - disc))), '#9ff3ff', 0.85 * (1 - 0.55 * s2(lin(1.2, 2.4, m.s))), { grain: 0.3 });
}
/** The light it leaves behind on its way up */
function trail(ctx, see, m) {
  const fade = 1 - s2(lin(0.9, 2.1, m.s));
  if (fade <= 0) return;
  const tail = Math.max(0, m.far - (10 + 26 * m.s));
  const points = [];
  const radii = [];
  for (let i = 0; i <= 18; i++) {
    const [x, y, k, deep] = see(m.path(mix(tail, m.far, i / 18)));
    if (deep < 1.2) continue;
    points.push([x, y]);
    radii.push(Math.max(0.6, 0.34 * m.r * k * (i / 18) ** 1.2));
  }
  if (points.length < 3) return;
  form(ctx, limb(points, radii, 40), rgba('#48d5ec', 0.42 * fade));
  form(ctx, limb(points, radii.map((r) => r * 0.36), 40), rgba('#e6fdff', 0.75 * fade));
}

/** Clark steps over the golden frame into his own light. In metres from the middle of the pane. From half way on he is behind the frame, and dark in front of the candle */
const steps = (t, p) => lin(p.from - 0.3, p.from + 0.36, t);
function clarkGoesIn(c, t, p) {
  const u = steps(t, p);
  const bow = s2(lin(p.something, p.house, t));
  const calm = { ...clarkShrugs(t, { ...p, clark: p.from - 1, end: p.from }) };
  onSheet(c, 'clark at home', (q) => {
    clarkS(q, mix(0.04, 0.3, u), mix(1.61, 1.36, s2(u)) - 0.46 * Math.sin(Math.PI * u), mix(2.26, 2.0, u), { ...calm, ph: 1.1 * u, amp: Math.sin(Math.PI * u), bow: 0.0001 + 0.5 * bow, nod: -0.2 - 0.5 * bow + 0.08 * Math.sin(t * 0.9) * bow });
    tint(q, '#4a1d38', 0.9 * s2(lin(0.45, 0.95, u)));
  });
}
const room = (t, p) => (c) => candlelight(c, t, { figure: steps(t, p) > 0.5 ? (q) => clarkGoesIn(q, t, p) : null, open: 1 - smooth(p.from + 0.05, p.from + 0.6, t) });

/** 1.31 → 1.32: the testers pull their caliper away, the lights in the hall go out, and Clark's year is the window of his house */
export const ringToWindow = {
  k: 'fn', lead: 0.36, dur: 1.5,
  fn: (ctx, u, before, after, t, s) => {
    const p = gardenPlan(s);
    const old = caliperPlan(s);
    after(ctx);
    const state = benchAt(t, old);
    const view = gardenCamera(t, p);
    const light = lin(p.from - 0.35, p.from + 0.2, t);
    if (light < 1) { // the lamps in the hall go out, and from the ring the light of the candle runs outwards over the boards of his house
      onSheet(ctx, 'the hall goes dark', (c) => {
        benchBehind(c, t, old, state.cam);
        tint(c, '#0b0830', 0.8 * s2(lin(0, 0.7, light)));
        const edge = 2200 * s2(light);
        if (edge < 1) return;
        const lit = c.createRadialGradient(view.x, view.y, Math.max(0, edge - 620), view.x, view.y, edge);
        lit.addColorStop(0, 'rgba(0,0,0,1)');
        lit.addColorStop(0.5, 'rgba(0,0,0,.5)');
        lit.addColorStop(1, 'rgba(0,0,0,0)');
        c.globalCompositeOperation = 'destination-out';
        c.fillStyle = lit;
        c.fillRect(-60, -60, W + 120, H + 120);
      });
    }
    const k = F / view.back;
    const print = 1 - s2(lin(p.from + 0.1, p.from + 0.7, t));
    if (print > 0) scaled(ctx, view.x, view.y, k / (300 / ROUND.r), (c) => { c.globalAlpha *= print; arcText(c, 'JACK CLARK', 0, 0, 334, 1, { size: 74, sp: 8, color: '#43220c' }); });
    if (steps(t, p) <= 0.5) scaled(ctx, view.x, view.y, k, (c) => clarkGoesIn(c, t, p));
    const still = 1 - lin(p.from - 0.355, p.from - 0.27, t); // for three frames he is still the one of the hall
    if (still > 0) {
      ctx.save();
      ctx.globalAlpha *= still;
      onSheet(ctx, 'clark in the hall', (c) => clarkAtBench(c, t, old, state.cam));
      ctx.restore();
    }
    const off = 2300 * lin(p.from - 0.3, p.from + 0.34, t) ** 2.2;
    if (off < 2280) {
      benchTool(ctx, t, old, state, state.cam, off);
      helper(ctx, t, old, state, state.cam, off);
    }
  },
};

/** Everything round the house, for the camera `see`. house(c) options go on to clarksHouse */
export function garden(ctx, t, p, see, { house = {}, shut = 1, crowd = true } = {}) {
  const light = flicker(t);
  const rev = lin(p.none, p.speed + 0.2, t) * (1 - s2(lin(p.every + 0.2, p.every + 1.3, t)));
  const there = s2(lin(p.bed + 0.4, p.house + 0.6, t)) * (1 - s2(lin(p.every + 0.2, p.every + 1.3, t)));
  const cold = crowd ? there * (0.55 + 0.45 * rev) : 0;
  const line = see([0, 0, 1e4])[1];
  sky(ctx, t, line);
  standing(ctx, see, [0, 42], (c) => c.drawImage(beyond(), -75, -14, 150, 15));
  lawn(ctx, see, t, { cold, light });
  const [x, y, k] = see([0, 0, 0]);
  clarksHouse(ctx, x, y, k, t, { cold: 0.5 * cold, ...house });
  standing(ctx, see, [-7.9, -2.4], (c) => {
    const sway = 0.12 * Math.sin(t * 1.55);
    for (const dx of [2.35, 2.95]) form(c, limb([[dx, -4.75], [dx + 3.9 * Math.sin(sway), -4.75 + 4.1 * Math.cos(sway)]], [0.022, 0.022], 8), '#8d6a86');
    c.save();
    c.translate(2.65 + 3.9 * Math.sin(sway), -4.75 + 4.1 * Math.cos(sway));
    c.rotate(-sway);
    form(c, (q) => q.roundRect(-0.42, 0, 0.84, 0.1, 0.03), '#7a4a5c', sh(0.4, 0, -0.1, 0, '#ffb873', 0.7));
    c.restore();
    c.drawImage(tree(), -6.4, -12.6, 14, 13);
  });
  const shake = (px) => {
    if (!crowd || rev <= 0) return 0;
    let lean = 0;
    for (const { x: mx } of CROWD) lean += Math.exp(-(((px - mx) / 1.1) ** 2));
    return 0.045 * rev * lean * Math.sin(38 * t + px * 2.6);
  };
  fence(ctx, see, { shut, cold, light, shake });
  if (crowd) for (const i of [0, 1, 2, 3, 4, 6, 5, 7, 8]) machine(ctx, see, i, t, p);
}

/** 1.32 to 1.34. glass = what we see in the April window of the plane that comes back */
export function clarksGarden(ctx, t, s, { glass = null, glow = 1, passed = 0 } = {}) {
  const p = gardenPlan(s);
  const view = gardenCamera(t, p);
  const see = gardenEye(view);
  if (view.y < 1500) garden(ctx, t, p, see, { shut: xo(lin(p.bed - 0.12, p.bed + 0.4, t)), house: { inside: room(t, p), bars: smooth(p.from + 0.3, p.from + 0.8, t) } });
  else {
    sky(ctx, t, see([0, 0, 1e4])[1]);
    CROWD.forEach((_, i) => machine(ctx, see, i, t, p));
  }
  if (t > p.he - 0.6) passing(ctx, t, p, passingEye(t, p), { on: s2(lin(p.april - 0.06, p.april + 0.14, t)), glass, glow, passed });
}
