// Rows 4.40 to 4.42. You have crumpled the sheet that said NORMAL, your arm is raised, and at the light box stands one doctor with his back to you. The camera walks past him: there are five, all looking closely.
// One finds the spot, with the second it only flickers, three see nothing. So your arm comes down, and you smooth the sheet out on your knee.
import {
  art, blob, flatLook, form, H, halo, lin, limb, memo, mix, osc, personF, prng, q4, rgba, s2, scaled, sh, trace, type, W, words,
} from '../../../../bausatz/index.mjs';
import { hand, handPath, POSE, mixPose } from '../../../../bausatz/hands.mjs';
import { birdScene, drawBird, lastBirds, sittingBirds } from './s4b_birds.mjs';
import { GOLD, WHO } from './look.mjs';
import { arm, between, camera, gloom, hair, handArm, onWallQuad, quadMap, ROUND, shadowOn, sheet, turnBy, way } from './s4b_parts.mjs';
import { scan, spotPts } from './scan.mjs';

const when = (s) => {
  const w = (phrase, row) => s.T.G(phrase, 0, s.r(row) - 0.05);
  return {
    a: s.r('4.40'), angry: w('angry', '4.40'),
    b: s.r('4.41'), looked: w('looked', '4.41'), same: w('the same scans', '4.41'), found: w('found it', '4.41'), fewer: w('fewer', '4.41'), two: w('two', '4.41'), five: w('five', '4.41'),
    c: s.r('4.42'), careless: w('carelessness', '4.42'), e: s.r('4.43'),
  };
};

// ── the place, metres: one long dark green wall, z = 0, five light boxes on it 2.1 m apart ──
const GAP = 2.1;
const BOX = { y0: 1.02, y1: 2.0, half: 0.72 };
const FIRST = { eye: [-1.45, 1.66, 3.75], at: [-1.0, 1.36, 0], f: 1330, cx: 960, cy: 540 };
const LAST = { eye: [-1.75, 1.62, 1.95], at: [2.9, 1.3, -0.1], f: 1080, cx: 900, cy: 560 };
/** The camera waits behind your shoulder, then it walks past the first back to the right */
function view(t, m) {
  const u = q4(lin(m.b - 0.35, m.same + 0.35, t));
  const drift = 0.56 * lin(m.same, m.c + 0.8, t) + 0.36 * lin(m.a - 0.4, m.b, t);
  const here = between(FIRST, LAST, u);
  return { u, cam: camera({ ...here, eye: [here.eye[0] + drift, here.eye[1], here.eye[2]] }) };
}
const TEAM = [WHO.colleague, WHO.colleagueB, WHO.colleagueC, { ...WHO.colleagueB, hair: 'bun' }, { ...WHO.colleague, hair: 'curl' }];
const onAt = (i, m) => (i ? m.b + 0.35 + i * 0.2 : m.a - 3);

function wall(c, cam, t, m) {
  const { face, sh: light } = cam;
  const far = 13;
  face(c, [[-6, 3.4, 0], [far, 3.4, 0], [far, 0, 0], [-6, 0, 0]], '#16403a', light([1, 3.4, 0], [1, 1.6, 0], '#0a211f', 0.8), light([1, 0, 0], [1, 1, 0], '#0a211f', 0.7));
  for (let i = 0; i < 16; i++) face(c, [[-6 + i * 1.2, 3.4, 0.004], [-6 + i * 1.2 + 0.02, 3.4, 0.004], [-6 + i * 1.2 + 0.02, 0, 0.004], [-6 + i * 1.2, 0, 0.004]], '#0f302d');
  face(c, [[-6, 0.16, 0.02], [far, 0.16, 0.02], [far, 0, 0.02], [-6, 0, 0.02]], '#0b2624');
  face(c, [[-6, 0, 0], [far, 0, 0], [far, 0, 5], [-6, 0, 5]], '#1d4a43', light([1, 0, 3.2], [1, 0, 0.6], '#0b2523', 0.9));
  for (let i = 0; i < 9; i++) face(c, [[-6, 0.002, 0.5 * i], [far, 0.002, 0.5 * i], [far, 0.002, 0.5 * i + 0.014], [-6, 0.002, 0.5 * i + 0.014]], '#0f322f'); // boards run along the wall
  for (let i = 0; i < 5; i++) {
    const on = s2(lin(onAt(i, m), onAt(i, m) + 0.25, t));
    if (!on) continue;
    const X = i * GAP;
    const [x, y, k] = cam.put([X, 0, 1.0]);
    halo(c, x, y, k * 1.25, '#d6f2e6', 0.55 * on, { flat: 0.42, grain: 0.3 });
    const [hx, hy, hk] = cam.put([X, 1.5, 0]);
    halo(c, hx, hy, hk * 1.75, '#bfe6da', 0.5 * on, { flat: 0.8, grain: 0.3 });
  }
}
const picture = () => art('4b box picture', 1440, 980, (c) => {
  form(c, [[0, 0], [1440, 0], [1440, 980], [0, 980]], '#eef6f1', sh(1440, 980, 500, 300, '#b9d6cf', 0.6));
  form(c, [[210, 60], [1230, 60], [1230, 920], [210, 920]], '#0e1524');
  scan(c, 720, 490, 940, { lit: 1 });
}, 1);
/** How sure number i is, 0..1: the first finds it, the second doubts and lets go */
const sure = (i, t, m) => {
  if (i === 0) return s2(lin(m.found, m.found + 0.35, t));
  if (i !== 1) return 0;
  const [a, b] = [m.found + 0.55, m.two + 0.35];
  return t < a || t > b ? 0 : Math.max(0, Math.sin(((t - a) / (b - a)) * 5 * Math.PI)) * mix(0.85, 0.4, lin(a, b, t));
};
function lamp(c, cam, i, t, m) {
  const on = s2(lin(onAt(i, m), onAt(i, m) + 0.25, t)) * (i && t < onAt(i, m) + 0.2 ? 0.6 + 0.4 * Math.sin(t * 70) : 1);
  const X = i * GAP;
  const { y0, y1, half } = BOX;
  const quad = (grow, z) => [[X - half - grow, y1 + grow, z], [X + half + grow, y1 + grow, z], [X + half + grow, y0 - grow, z], [X - half - grow, y0 - grow, z]];
  cam.face(c, quad(0.05, 0.1), '#24332f', cam.sh([X, y1 + 0.1, 0.1], [X, y0, 0.1], '#7da79b', 0.5));
  const corners = quad(0, 0.11).map((p) => cam.put(p).slice(0, 2));
  if (on < 1) form(c, corners, '#2f4642');
  if (on <= 0) return;
  c.save();
  c.globalAlpha *= on;
  onWallQuad(c, picture(), corners);
  c.restore();
  const a = sure(i, t, m);
  if (a > 0) {
    const place = quadMap(corners);
    const ring = spotPts(720, 490, 940, ROUND * 2.1, 60).map(([x, y]) => place(x / 1440, y / 980));
    const [gx, gy] = [0, 1].map((k) => ring.reduce((sum, p) => sum + p[k], 0) / ring.length);
    halo(c, gx, gy, cam.put([X, 1.5, 0.1])[2] * 0.36, GOLD.base, 0.75 * a, { grain: 0.2 });
    c.save();
    c.globalAlpha *= a;
    hair(c, ring, 1, { wide: 5, glow: 0 });
    c.restore();
  }
}
/** Five people, five ways of looking. from, to = how far beside the middle of the box they stand before and while they search, z = their distance to the wall, tilt = how far they bend to one side, in radians */
const WAYS = [
  { from: -0.5, to: -0.92, z: 0.66, h: 1.82, tilt: 0.03 }, // steps aside, so that we see what he sees
  { from: 0.72, to: 0.8, z: 0.62, h: 1.66, tilt: -0.05 }, // one hand at the chin
  { from: 0.5, to: 0.62, z: 1.5, h: 1.74, tilt: 0 }, // hands on the hips, two steps back
  { from: -0.2, to: 0.12, z: 0.34, h: 1.62, tilt: -0.13 }, // nose at the glass
  { from: 0.7, to: 0.9, z: 2.1, h: 1.8, tilt: 0.06 }, // scratches the back of his head
];
/** Their arms over the body, in its units */
function armsOf(c, i, look, t, m) {
  const one = (side, palm, options) => arm(c, look, [side * 98, -768], palm, { bend: side < 0 ? 1 : -1, rim: 1, lit: side > 0 ? 0.8 : 0.25, turn: 1.6, ...options });
  if (i === 1) {
    one(-1, [-60, -600], { bend: -1, turn: 0.2 });
    one(1, [70, -800 + 6 * osc(t, 1, 3, 2)], { bend: -1, turn: -1.4 });
  } else if (i === 2) {
    one(-1, [-120, -545], { bend: 1, turn: 0.4 });
    one(1, [120, -545], { bend: -1, turn: 2.7 });
  } else if (i === 4) {
    one(-1, [-124, -440]);
    one(1, [50, -900 + 9 * Math.sin(t * 7) * s2(lin(m.fewer - 0.4, m.fewer, t))], { bend: -1, turn: -2.4 });
  }
}
function team(c, cam, i, t, m) {
  const who = TEAM[i];
  if (i && t < m.b - 0.1) return; // in 4.40 there is only the first
  const light = lin(onAt(i, m), onAt(i, m) + 0.12, t); // until his lamp is on he is a dark outline, never a ghost
  const lean = s2(lin(m.b + 0.2 + 0.12 * i, m.looked + 0.4 + 0.1 * i, t));
  const { from, to, z, h, tilt } = WAYS[i];
  const [X, Z] = [i * GAP + mix(from, to, lean), mix(z + 0.2, z, lean)];
  const [x, y, k, depth] = cam.put([X, 0, Z]);
  if (depth < 0.7 || x < -700 || x > W + 500) return;
  const figure = (q, look) => scaled(q, x, y, (k * h) / 1000, (p) => {
    p.rotate(tilt * lean);
    const raised = i === 1 || i === 4;
    if (raised) armsOf(p, i, look, t, m); // hands in front of the face lie behind the head for us
    personF(p, 0, 0, 1000, { ...who, look, t: t + i, back: 1, away: 1, turn: [0.5, -0.45, 0.1, -0.3, 0.3][i] * lean + 0.1 * osc(t, 1, i * 2.3, 1.4), nod: [-0.05, -0.25, 0.25, -0.35, 0.1][i] * lean, arms: ['down', 'none', 'none', 'pocket', 'none'][i], l: 0.25, r: 1, shade: 0.8 });
    if (!raised) armsOf(p, i, look, t, m);
  });
  if (light > 0) shadowOn(c, cam, [X, 0.01, Z], h, [0.12, 1.5], (q) => personF(q, 0, 0, 1000, { look: flatLook('#06201d'), back: 1 }), 0.7 * light);
  if (light < 1) figure(c, flatLook('#0c2a27'));
  if (light <= 0) return;
  c.save();
  c.globalAlpha *= light;
  figure(c, who.look);
  c.restore();
}

// ── you, close to us, and the ball in your hand ──
const FACETS = memo('4b ball', () => {
  const random = prng(4001);
  const outer = Array.from({ length: 13 }, (_, i) => { const a = (i / 13) * 2 * Math.PI; const r = mix(0.88, 1.06, random()); return [Math.cos(a) * r, Math.sin(a) * r]; });
  const inner = Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * 2 * Math.PI + 0.3; const r = mix(0.4, 0.6, random()); return [Math.cos(a) * r, Math.sin(a) * r]; });
  const list = [];
  outer.forEach((p, i) => {
    const near = (q) => inner.reduce((best, one) => (Math.hypot(one[0] - q[0], one[1] - q[1]) < Math.hypot(best[0] - q[0], best[1] - q[1]) ? one : best));
    const next = outer[(i + 1) % 13];
    list.push([p, next, near(next)], [p, near(next), near(p)]);
  });
  inner.forEach((p, i) => list.push([p, inner[(i + 1) % 7], [0.06, -0.05]]));
  return { outer, list: list.map((points) => ({ points, tone: random() })) };
});
/** The crumpled sheet: facets of paper, on some of them a piece of a letter. r in px */
export function ball(ctx, x, y, r, turn = 0) {
  scaled(ctx, x, y, r, (c) => {
    c.rotate(turn);
    form(c, FACETS.outer, '#cfc6d4');
    for (const { points, tone } of FACETS.list) {
      const lit = (points.reduce((sum, [px, py]) => sum + px * 0.8 - py * 0.6, 0) / 3 + 1) / 2;
      form(c, points, ['#a79cb8', '#c9bfd0', '#e9e2e4', '#fbf7f0'][Math.min(3, Math.floor(lit * 2.6 + tone * 1.6))]);
    }
    c.save();
    c.beginPath();
    trace(c, FACETS.outer);
    c.clip();
    for (const [char, px, py, angle, size] of [['N', -0.62, 0.02, -0.5, 0.62], ['O', 0.02, -0.38, 0.35, 0.5], ['R', 0.16, 0.5, 0.9, 0.56], ['M', -0.4, 0.82, -0.2, 0.44]]) {
      c.save();
      c.translate(px, py);
      c.rotate(angle);
      type(c, char, 0, 0, { size, color: '#352c52' });
      c.restore();
    }
    c.restore();
  });
}
/** Where the ball is while your arm is raised */
export const BALL = { x: 1030, y: 236, r: 104 };
function you(ctx, t, m, u, { paper: holding = 1 } = {}) {
  if (u >= 0.98) return;
  const away = u ** 1.5;
  const tremble = 5 * osc(t, 1, 2, 5) * lin(m.a, m.angry, t);
  const back = 26 * s2(lin(m.a + 0.2, m.angry + 0.2, t));
  ctx.save();
  ctx.translate(-1500 * away, 160 * away);
  personF(ctx, 400, 2160 + 20 * away, 2120, { ...WHO.you, t, back: 1, away: 1, arms: 'none', turn: 0.2, nod: 0.05, l: 0.2, r: 1, shade: 0.85 });
  const [hx, hy] = [BALL.x + back * 0.7, BALL.y + 92 + tremble - back * 0.4];
  handArm(ctx, WHO.you.look, [610, 650], [838, 962], [hx, hy], 126, 330, {
    pose: POSE.mug, yaw: 150, roll: 14, pitch: -10, l: 0.2, r: 1, t, sleeve: 30,
    holding: (c) => holding && ball(c, hx - 12, hy - 96, BALL.r, 0.12 * osc(t, 1, 1, 3)),
  });
  ctx.restore();
}

export function boxScene(ctx, t, s, { hands = 1 } = {}) {
  const m = when(s);
  const { u, cam } = view(t, m);
  form(ctx, [[-90, -90], [W + 90, -90], [W + 90, H + 90], [-90, H + 90]], '#0a211f');
  wall(ctx, cam, t, m);
  for (let i = 4; i >= 0; i--) lamp(ctx, cam, i, t, m);
  for (let i = 4; i >= 0; i--) team(ctx, cam, i, t, m);
  gloom(ctx, mix(1010, 760, u), 520, { a: 0.36, near: 520, far: 1450, tone: '#1c4a52' });
  if (hands) you(ctx, t, m, u);
  words(ctx, t, [{ w: 'SPECIALISTS:', t: m.found + 0.05, e: m.found + 0.5 }], 716, 132, { size: 42, font: 'sans', weight: 600, color: '#cfe9dd', dur: 0.3 });
  words(ctx, t, [{ w: 'FEWER THAN 2', t: m.fewer, e: m.two + 0.3 }, { w: 'OF 5', t: m.five - 0.1, e: m.five + 0.3 }], 712, 240, { size: 118, dur: 0.35 });
}

// ── 4.42: from above on your knees. The light of the boxes comes from the left ──
const PAPER = [600, 780];
const paper = () => art('4b smoothed sheet', ...PAPER, (c) => {
  form(c, [[0, 0], [600, 0], [600, 780], [0, 780]], '#f6efe4', sh(600, 780, 200, 300, '#c9b9c6', 0.55));
  for (const [y, w] of [[96, 380], [138, 270]]) form(c, (q) => q.roundRect(66, y, w, 15, 7), '#b5a8bb');
  type(c, 'NORMAL', 300, 420, { size: 140, align: 'center', color: '#2b2350' });
  for (const [y, w] of [[540, 468], [582, 420], [624, 300]]) form(c, (q) => q.roundRect(66, y, w, 15, 7), '#b5a8bb');
}, 1.4);
const CREASES = memo('4b creases', () => {
  const random = prng(4201);
  const net = Array.from({ length: 6 * 7 }, (_, i) => [((i % 6) / 5) * 600 + (i % 6 && i % 6 < 5 ? 80 * (random() - 0.5) : 0), (Math.floor(i / 6) / 6) * 780 + (i > 5 && i < 36 ? 80 * (random() - 0.5) : 0)]);
  const list = [];
  for (let r = 0; r < 6; r++) for (let k = 0; k < 5; k++) { const [a, b, d, e] = [r * 6 + k, r * 6 + k + 1, r * 6 + k + 7, r * 6 + k + 6].map((i) => net[i]); list.push([a, b, e], [b, d, e]); }
  return list.map((points) => ({ points, tone: random() * 2 - 1 }));
});
/** The sheet on your knee: middle, how smooth it is 0..1 */
const LAP = { x: 950, y: 470, turn: -0.07, size: 1 };
/** How much closer the camera has come, about the middle of the picture */
const lapPush = (t, m) => 1 + 0.07 * lin(m.c - 0.5, m.e + 0.5, t);
export const paperQuad = (t, s) => [[-300, -390], [300, -390], [300, 390], [-300, 390]].map((p) => {
  const [x, y] = turnBy(p, LAP.turn);
  const k = lapPush(t, when(s));
  return [W / 2 + (LAP.x + x * LAP.size - W / 2) * k, H / 2 + (LAP.y + y * LAP.size - H / 2) * k];
});
const smoothAt = (t, m) => 0.1 + 0.42 * s2(lin(m.c - 0.1, m.careless + 0.1, t)) + 0.4 * s2(lin(m.careless + 0.3, m.e - 0.3, t));
function onLap(ctx, smooth) {
  ctx.save();
  ctx.translate(LAP.x, LAP.y);
  ctx.rotate(LAP.turn);
  form(ctx, [[-286, -372], [322, -376], [330, 414], [-280, 410]], 'rgba(10,22,40,0.5)');
  ctx.drawImage(paper(), -300, -390, 600, 780);
  for (const { points, tone } of CREASES) form(ctx, points.map(([x, y]) => [x - 300, y - 390]), rgba(tone > 0 ? '#ffffff' : '#6b5a86', Math.abs(tone) * mix(0.62, 0.1, smooth)));
  ctx.restore();
}
const lapPlace = () => art('4b lap', W + 160, H + 160, (c) => {
  c.translate(80, 80);
  form(c, [[-80, -80], [W + 80, -80], [W + 80, H + 80], [-80, H + 80]], '#123a3b', sh(-80, 300, 1300, 700, '#4f9488', 0.75), sh(W + 80, 0, 1100, 500, '#081e22', 0.8));
  for (let i = 0; i < 9; i++) { // floor boards, and one slab of light from the box on the left
    const x = -200 + i * 270;
    form(c, [[x, -80], [x + 7, -80], [x - 130, H + 80], [x - 140, H + 80]], '#0a2a2d');
  }
  form(c, [[-80, 120], [560, -80], [980, -80], [-80, 640]], null, sh(-80, 200, 760, 160, '#e2fbec', 0.55));
  // legs and coat, from above: the lap comes from below, both knees point away from us
  const [base, edge, dark] = WHO.you.look.legs;
  form(c, limb([[420, 640], [520, 700], [700, 880]], [40, 90, 100]), 'rgba(4,18,24,0.4)');
  for (const [side, x0, x1] of [[-1, 700, 560], [1, 1240, 1390]]) {
    form(c, limb([[x1 - side * 10, 120], [x1 + side * 30, -40]], [92, 78]), dark, sh(x1 - 120, 40, x1, 40, edge, 0.5));
    form(c, [[x1 - 74, -20], [x1 + 74, -20], [x1 + 60, -90], [x1 - 60, -90]], '#1a1c3a');
    form(c, limb([[x0, 1200], [mix(x0, x1, 0.5), 700], [x1, 190]], [250, 200, 136]), base, sh(x1 - 260, 500, x1 + 20, 540, edge, 0.75), sh(x1 + 230, 600, x1 + 20, 560, dark, 0.85));
  }
  const coat = WHO.you.look.coat;
  form(c, (q) => blob(q, [[300, H + 90, 1], [360, 900], [560, 770], [800, 800], [950, 900], [1100, 800], [1360, 770], [1560, 900], [1620, H + 90, 1]]), coat[0], sh(300, 860, 760, 1000, coat[1], 0.7), sh(1640, 960, 1150, 1000, coat[2], 0.85));
}, 1);
/** away 0..1 = both hands have left the sheet, towards us */
export function lapScene(ctx, t, s, { away = 0 } = {}) {
  const m = when(s);
  const smooth = smoothAt(t, m);
  ctx.save();
  const push = lapPush(t, m);
  ctx.translate(W / 2, H / 2);
  ctx.scale(push, push);
  ctx.translate(-W / 2, -H / 2);
  ctx.drawImage(lapPlace(), -80, -80, W + 160, H + 160);
  onLap(ctx, smooth);
  const { look } = WHO.you;
  const stroke = s2(lin(m.c - 0.2, m.careless + 0.1, t)) - s2(lin(m.careless + 0.08, m.careless + 0.34, t)) + s2(lin(m.careless + 0.34, m.e - 0.25, t)); // twice from the middle outwards
  const lift = 26 * Math.sin(Math.PI * lin(m.careless + 0.08, m.careless + 0.34, t));
  const right = [mix(1000, 1236, stroke) + lift + 420 * away, mix(770, 700, stroke) - lift + 760 * away];
  const left = [676 - 10 * stroke - 420 * away, 800 + 4 * Math.sin(t * 1.9) + 700 * away];
  for (const [[x, y], side, options] of [
    [left, 'left', { pose: POSE.rest, yaw: 180, roll: 24, elbow: [420, 1230] }],
    [right, 'right', { pose: mixPose(POSE.flat, POSE.pat, 0.3), yaw: 180, roll: mix(-26, -4, stroke), elbow: [1530, 1240] }],
  ]) {
    const all = { ...options, side, look, l: 1, r: 0.1, shade: 0.7, sleeve: 60, t };
    form(ctx, handPath(x + 26 + lift, y + 18 + lift, 470, all), 'rgba(60,44,92,0.42)');
    hand(ctx, x, y, 470, all);
  }
  ctx.restore();
  gloom(ctx, 900, 480, { a: 0.75, near: 360, far: 1200, tone: '#1b4650' });
}

// ── 4.39 ⇒ 4.40: the birds leave the wires, crowd together and are the ball of paper in your hand ──
export const birdsToBall = way(0.4, 1.3, (ctx, u, { before, after, t, s, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const wide = mix(lin(0.3, 0.92, u), s2(lin(0.3, 0.92, u)), 0.5);
  const m = when(next);
  birdScene(ctx, t, s, { upTo: 0 });
  if (wide > 0) { // the dark room comes up behind them, from the ball outwards, along the edge of its crumpled outline
    const now = sheet(3, (c) => boxScene(c, t, next, { hands: 0 }));
    const far = 16 * wide ** 1.4 + 0.9 * lin(0, 0.1, wide);
    const edge = FACETS.outer.map(([x, y]) => [BALL.x + x * BALL.r * far, BALL.y + y * BALL.r * far]);
    ctx.save();
    ctx.beginPath();
    trace(ctx, edge);
    ctx.clip();
    ctx.drawImage(now, 0, 0);
    ctx.restore();
    ctx.save();
    ctx.translate(0, 1100 * (1 - q4(lin(0.5, 0.97, u))));
    you(ctx, t, m, 0, { paper: 0 });
    ctx.restore();
  }
  const [bx, by] = [BALL.x - 12, BALL.y - 4];
  const sorted = lastBirds(t, s);
  let arrived = 0;
  const leaves = (i) => 0.07 + 0.0042 * ((i * 17) % 44); // each sits until its own moment, never two of the same bird
  sittingBirds(ctx, t, s, (i) => u <= leaves(i));
  for (const [i, [x, y, size]] of sorted.entries()) {
    if (u <= leaves(i)) continue;
    const v = lin(leaves(i), 0.44 + 0.0045 * i, u);
    if (v >= 1) { arrived++; continue; }
    const e = v * v * (3 - 2 * v);
    const [px, py] = [mix(x, bx, e) + 120 * Math.sin(Math.PI * e) * Math.sin(i * 2.4), mix(y - 40 * size, by, e) - 130 * Math.sin(Math.PI * e)];
    scaled(ctx, px, py, size * (1 - 0.25 * e), (c) => drawBird(c, Math.sin(v * 26 + i)), -0.3, bx < x);
  }
  if (arrived && u < 0.97) ball(ctx, bx, by, BALL.r * (0.25 + 0.75 * s2(arrived / sorted.length)), 3 * (1 - lin(0.4, 0.9, u)));
  if (u > 0.9) { ctx.save(); ctx.globalAlpha *= s2(lin(0.9, 1, u)); ctx.drawImage(sheet(2, after), 0, 0); ctx.restore(); }
  return null;
});
// ── 4.41 ⇒ 4.42: the camera swings back to the left, to you ──
export const backToYou = way(0.5, 1.0, (ctx, u, { before, after }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = q4(u);
  const [a, b] = [sheet(2, before), sheet(3, after)];
  ctx.drawImage(a, e * W, 0);
  ctx.drawImage(b, (e - 1) * W, 0);
  // the post of the door goes by between the two, close to the lens
  const x = e * W;
  form(ctx, [[x - 130, -90], [x + 130, -90], [x + 130, H + 90], [x - 130, H + 90]], '#0b2624', sh(x - 140, 500, x + 40, 500, '#4f9488', 0.7));
  return null;
});
