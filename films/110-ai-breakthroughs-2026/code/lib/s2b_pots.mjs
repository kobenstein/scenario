// Rows 2.48 to 2.50: a stove with 384 tiny pots, a robot arm lifts lid after lid, and it is always grey smoke. The tray already slides towards the bin when a hand takes hold of its edge.
// Then we are in one of the pots and look up: two chemists, two ingredients, back to back. They get a pot of their own each. Weeks later seven lids go up, six times gold.
// Metres for the stove and the seven pots. The pot from inside is drawn in px.
import {
  art, blob, circlePts, form, H, halo, limb, lin, memo, mix, osc, personF, plate, prng, q4, ring, s2, sh, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { GOLD, WHO } from './look.mjs';
import { box, camera, contact, gloom, grow, heard, inside, page, placed, put, ramp, swelling, through, way } from './s2b_parts.mjs';
import { jarLids, recipe } from './s2b_recipe.mjs';

const times = (s) => {
  const [a, b, c] = [heard(s, '2.48'), heard(s, '2.49'), heard(s, '2.50')];
  return {
    start: s.r('2.48') - 0.45, tried: a('tried'), hundred: a('four hundred'), nearly: a('nearly always'), failed: a('failed'),
    could: s.r('2.49'), trash: b('trash'), human: b('human'), noticed: b('noticed'), two: b('two ingredients'), stand: b("couldn't stand"), other: b('each other'),
    weeks: s.r('2.50'), worked: c('it worked'), six: c('six'), seven: c('seven'), e: s.r('2.51'),
  };
};

// ── one pot with its lid, seen from a little above ──
const COPPER = { base: '#b0643c', light: '#ffd9a4', dark: '#3c1a24' };
/** 200 wide, 170 high, its foot at 0, 0. lid: false = open, dark inside; gold = it shines from inside; tone = its metal */
const potArt = (lid, inner = 'dark', tone = COPPER, key = 'copper') => art(`2b pot ${lid} ${inner} ${key}`, 330, 260, (c) => {
  c.translate(165, 226);
  for (const s of [-1, 1]) form(c, limb([[s * 92, -96], [s * 140, -100], [s * 140, -74], [s * 94, -70]], [8, 9, 9, 8], 24), tone.dark, sh(0, -110, 0, -76, tone.light, 0.6));
  form(c, (q) => blob(q, [[-100, -124, 1], [-98, -30], [-74, 0], [0, 10], [74, 0], [98, -30], [100, -124, 1]], { k: 0.4 }), tone.base, sh(-104, 0, 10, 0, tone.light, 0.85), sh(104, 0, -6, 0, tone.dark, 0.9));
  form(c, (q) => q.ellipse(0, -124, 101, 34, 0, 0, 6.29), tone.light, sh(100, -100, -60, -130, tone.base, 0.9));
  const [deep, shine] = inner === 'gold' ? [GOLD.base, GOLD.core] : ['#1e1220', '#6b4a52'];
  form(c, (q) => q.ellipse(0, -122, 88, 27, 0, 0, 6.29), deep, sh(0, -96, 0, -128, shine, inner === 'gold' ? 0.9 : 0.35));
  if (lid) lidOn(c, 0, -126, tone);
}, key === 'teal' ? 2.6 : 1.4);
function lidOn(c, x, y, tone = COPPER) {
  form(c, (q) => blob(q, [[x - 104, y, 1], [x - 84, y - 30], [x, y - 52], [x + 84, y - 30], [x + 104, y, 1], [x, y + 34]], { k: 0.42 }), tone.base, sh(x - 100, y - 40, x + 20, y, tone.light, 0.85), sh(x + 104, y + 20, x, y - 10, tone.dark, 0.85));
  form(c, (q) => q.ellipse(x, y - 58, 17, 13, 0, 0, 6.29), tone.dark, sh(x - 16, y - 70, x + 6, y - 56, tone.light, 0.8));
}
const lidArt = (tone = COPPER, key = 'copper') => art(`2b pot lid ${key}`, 260, 130, (c) => { c.translate(130, 84); lidOn(c, 0, 0, tone); }, key === 'teal' ? 2.6 : 1.4);

/** Smoke that comes out of a pot at (x, y), age in seconds, size in px. kind 'grey' | 'gold' */
export function smoke(ctx, x, y, size, age, { kind = 'grey', seed = 1, a = 1 } = {}) {
  if (age <= 0) return;
  const random = prng(seed * 97);
  const [dark, light] = kind === 'grey' ? ['#7c7486', '#d8cfd2'] : ['#d99a2a', '#fff0b4'];
  for (let i = 0; i < 9; i++) {
    const own = age - i * 0.09;
    const [p, q] = [random(), random()];
    if (own <= 0) continue;
    const life = lin(0, 1.9, own);
    if (life >= 1) continue;
    const r = size * (0.16 + 0.5 * Math.sqrt(life)) * (0.7 + 0.5 * p);
    const px = x + size * (0.34 * Math.sin(own * 2.1 + q * 6) * life + (q - 0.5) * 0.35);
    const py = y - size * (0.1 + 1.75 * life ** 0.8 * (0.75 + 0.4 * p));
    ctx.save();
    ctx.globalAlpha *= a * Math.min(1, own * 7) * (1 - life) ** 0.6;
    form(ctx, circlePts(px, py, r, 26), dark, sh(px - r, py - r, px + r * 0.4, py + r * 0.3, light, 0.85));
    ctx.restore();
  }
}

// ── the stove ──
const [COLS, ROWS] = [24, 16];
const STEP = 0.235;
const POT = 0.2; // width of one pot in metres
const LIFTS = (m) => [{ i: 11, j: 1, t: m.tried - 0.1 }, { i: 15, j: 2, t: m.hundred - 0.42 }, { i: 7, j: 2, t: m.hundred + 0.62 }, { i: 13, j: 3, t: m.nearly + 0.3 }];
const SHINES = { i: 16, j: 14 };
const potSpot = (i, j) => [(i - (COLS - 1) / 2) * STEP, 0, -j * STEP * 1.08];
const stoveView = (t, m) => { const u = lin(m.start, m.human, t); return camera({ eye: [mix(-0.5, -0.24, u), mix(1.62, 1.5, u), mix(1.85, 1.6, u)], at: [0.12, 0, -1.25], f: 1250, cx: 960, cy: 560 }); };
const wall = () => memo('2b stove wall', () => plate(W / 2, 300, (x, y) => 0.1 + 0.62 * Math.exp(-(((x - 520) / 430) ** 2 + ((y - 60) / 170) ** 2)), [[0, '#14161f'], [0.4, '#32323f'], [0.75, '#7a5c4e'], [1, '#ffd79a']], { grain: 0.3, seed: 248 }));
/** The tray turns round this point and slides that far, px */
const HINGE = [2.6, 0, 0.6];
const SLIDES = [560, -40];
const onTray = (cam, point, { slide, tip }) => {
  const [[px, py], [x, y]] = [cam.put(HINGE), cam.put(point)];
  const [dx, dy] = [x - px - slide * SLIDES[0], y - py + slide * SLIDES[1]];
  return [px + dx * Math.cos(tip) + dy * Math.sin(tip), py - dx * Math.sin(tip) + dy * Math.cos(tip)];
};
function stove(ctx, cam, t, m, { slide = 0, tip = 0 } = {}) {
  const edge = cam.put([0, 0.0, -4.15])[1];
  form(ctx, box(-200, -200, W + 400, H + 400), '#191a26');
  ctx.drawImage(wall(), -20, edge - 560, W + 40, 600);
  // the lamp of the hood
  const [hx, hy, hk] = cam.put([0.2, 0.92, -4.2]);
  form(ctx, [[hx - 2.6 * hk, hy - 0.5 * hk], [hx + 2.6 * hk, hy - 0.5 * hk], [hx + 2.2 * hk, hy], [hx - 2.2 * hk, hy]], '#2b2c3a', sh(0, hy, 0, hy - 0.3 * hk, '#ffcf94', 0.6));
  form(ctx, box(hx - 1.7 * hk, hy - 3, 3.4 * hk, 14), '#fff3d2');
  halo(ctx, hx, hy + 30, 900, '#ffbf78', 0.5, { flat: 0.55, grain: 0.3 });
  cam.face(ctx, [[-7, -0.03, -4.15], [7, -0.03, -4.15], [7, -0.03, 1.3], [-7, -0.03, 1.3]], '#2c2c38', cam.sh([0, 0, -4.1], [0, 0, -0.8], '#e8a066', 0.8), cam.sh([0, 0, 1.1], [0, 0, -1], '#0b0c14', 0.8));
  // the tray and its pots tip as one piece
  ctx.save();
  if (tip || slide) { const [px, py] = cam.put(HINGE); ctx.translate(px, py); ctx.rotate(-tip); ctx.translate(-px - slide * SLIDES[0], -py + slide * SLIDES[1]); }
  const [x0, x1, z0, z1] = [-COLS * STEP * 0.5 - 0.1, COLS * STEP * 0.5 + 0.1, -ROWS * STEP * 1.08 - 0.02, 0.26];
  cam.face(ctx, [[x0, -0.02, z0], [x1, -0.02, z0], [x1, -0.02, z1], [x0, -0.02, z1]], '#4a4654', cam.sh([0, 0, z0], [0, 0, -1.2], '#ffc68c', 0.75), cam.sh([x0, 0, z1], [0.6, 0, -1], '#15141f', 0.7));
  cam.face(ctx, [[x0, -0.02, z1], [x1, -0.02, z1], [x1, 0.05, z1], [x0, 0.05, z1]], '#8a7f8c', cam.sh([0.4, 0, z1], [-2.4, 0, z1], '#ffd9ae', 0.4));
  const lifts = LIFTS(m);
  const drawPot = (i, j) => {
    const [x, y, k, depth] = cam.put(potSpot(i, j));
    if (depth < 0.3 || x < -300 || x > W + 300 || y > H + 420) return;
    const size = (POT * k) / 200;
    const mine = lifts.find((l) => l.i === i && l.j === j);
    const glimmer = i === SHINES.i && j === SHINES.j ? lin(m.nearly - 0.2, m.nearly + 0.5, t) : 0;
    const jitter = tip > 0 ? 3 * Math.sin(t * 40 + i * 3 + j) * size : 0;
    form(ctx, (q) => q.ellipse(x + 14 * size, y + 22 * size, 112 * size, 40 * size, 0, 0, 6.29), 'rgba(10,8,18,0.5)'); // the lamp stands behind them
    const opened = mine && t > mine.t - 0.12;
    ctx.drawImage(potArt(!opened, glimmer > 0 ? 'gold' : 'dark'), x - 165 * size + jitter, y - 226 * size, 330 * size, 260 * size);
    if (glimmer > 0) {
      const flick = glimmer * (0.75 + 0.25 * Math.sin(t * 5));
      halo(ctx, x, y - 140 * size, 620 * size, GOLD.base, 0.8 * flick, { grain: 0.2 });
      form(ctx, (q) => q.ellipse(x, y - 126 * size, 104 * size, 15 * size, 0, 0, 6.29), GOLD.light);
    }
    if (mine) smoke(ctx, x, y - 130 * size, 330 * size, (t - mine.t) * 0.8, { seed: i });
  };
  for (let j = ROWS - 1; j >= 0; j--) for (let i = 0; i < COLS; i++) drawPot(i, j);
  ctx.restore();
}
/** The robot arm: it lifts a lid, lets the smoke out, puts it down again and goes on to the next */
function machine(ctx, cam, t, m, away = 0) {
  const lifts = LIFTS(m);
  const over = (l) => { const [x, y, k] = cam.put(potSpot(l.i, l.j)); const size = (POT * k) / 200; return [x, y - 184 * size, size]; };
  let at = [1500, 250, over(lifts[0])[2]];
  let holds = 0;
  lifts.forEach((l) => {
    const goal = over(l);
    const from = at; // where it is right now, perhaps still putting the last lid down
    const start = l.t - 0.45;
    if (t < start) return;
    const go = q4(lin(start, l.t - 0.12, t));
    at = [0, 1, 2].map((v) => mix(from[v], goal[v], go));
    at[1] -= 150 * Math.sin(Math.PI * go) * goal[2];
    const up = xo(lin(l.t - 0.1, l.t + 0.12, t));
    at[1] -= 118 * goal[2] * up;
    at[0] += 74 * goal[2] * up;
    holds = t > l.t - 0.12 && t < l.t + 0.62 ? 1 : 0;
    if (t > l.t + 0.36) { const down = s2(lin(l.t + 0.36, l.t + 0.6, t)); at[1] += 118 * goal[2] * up * down; at[0] -= 74 * goal[2] * up * down; }
  });
  at = [at[0] + 900 * away, at[1] - 500 * away, at[2]];
  const [x, y, size] = at;
  if (holds) ctx.drawImage(lidArt(), x - 130 * size, y + 4 * size, 260 * size, 130 * size);
  const wrist = [x + 26, y - 170 * size * 0.9];
  const elbow = [x + 330, y - 330];
  const root = [2020, mix(120, 60, away)];
  const shell = (points, radii) => { const [a, b] = [points[0], points.at(-1)]; const [nx, ny] = [-(b[1] - a[1]), b[0] - a[0]]; const long = Math.hypot(nx, ny) || 1; const r = radii[0] * 1.1; const [cx, cy] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; form(ctx, limb(points, radii, 30), '#c9ced6', sh(cx - (nx / long) * r, cy - (ny / long) * r, cx + (nx / long) * r * 0.4, cy + (ny / long) * r * 0.4, '#fff3dc', 0.8), sh(cx + (nx / long) * r, cy + (ny / long) * r, cx - (nx / long) * r * 0.2, cy - (ny / long) * r * 0.2, '#4b5068', 0.85)); };
  shell([root, elbow], [104, 78]);
  form(ctx, circlePts(...elbow, 88, 50), '#2b2e44', sh(elbow[0] - 80, elbow[1] - 80, elbow[0], elbow[1], '#c9b6a8', 0.6));
  form(ctx, circlePts(...elbow, 40, 30), '#c9ced6', sh(elbow[0] - 36, elbow[1] - 36, elbow[0] + 10, elbow[1], '#ffffff', 0.7));
  shell([elbow, wrist], [66, 44]);
  form(ctx, circlePts(...wrist, 46, 34), '#2b2e44', sh(wrist[0] - 40, wrist[1] - 40, wrist[0], wrist[1], '#c9b6a8', 0.6));
  const g = 78 * size;
  for (const s of [-1, 1]) form(ctx, limb([[wrist[0] + s * 10, wrist[1] + 20], [wrist[0] + s * 34 - 14, wrist[1] + 60], [x + s * (holds ? 14 : 30) * size, y + 0.12 * g]], [15, 13, 8], 24), '#2b2e44', sh(wrist[0] - 60, 0, wrist[0] + 10, 0, '#c9b6a8', 0.55));
}
/** The bin at the lower left, its open mouth waits for the tray */
function bin(ctx, u) {
  if (u <= 0) return;
  put(ctx, 250, mix(1500, 930, u), 1, (c) => {
    form(c, [[-330, 0], [330, 0], [270, 700], [-270, 700]], '#39404e', sh(330, 0, 40, 0, '#d8a27c', 0.6), sh(-330, 0, -60, 0, '#0c0e18', 0.7));
    for (const x of [-220, -110, 0, 110, 220]) form(c, limb([[x, 40], [x * 0.84, 700]], [5, 5], 6), 'rgba(12,14,24,0.6)');
    form(c, (q) => q.ellipse(0, 0, 350, 92, 0, 0, 6.29), '#7f8796', sh(350, 0, -100, 0, '#ffd9b0', 0.6));
    form(c, (q) => q.ellipse(0, 4, 312, 72, 0, 0, 6.29), '#0a0b14', sh(0, 80, 0, 10, '#3c3f52', 0.7));
  });
}
export function stoveScene(ctx, t, s) {
  const m = times(s);
  const cam = stoveView(t, m);
  // the tray goes on "ended up in the trash" and stops at the hand of a human
  const goes = s2(lin(m.could + 0.1, m.human - 0.05, t));
  const stop = ring(t - m.human, 3.2, 5);
  const moves = { slide: 0.42 * goes, tip: 0.07 * goes + 0.02 * stop * lin(m.human - 0.01, m.human, t) };
  stove(ctx, cam, t, m, moves);
  machine(ctx, cam, t, m, q4(lin(m.could - 0.15, m.could + 0.6, t)));
  bin(ctx, q4(lin(m.could, m.could + 0.6, t)));
  const count = Math.round(mix(1, 384, q4(lin(m.tried - 0.2, m.hundred + 0.75, t))));
  const label = 1 - s2(lin(m.could - 0.1, m.could + 0.35, t));
  if (label > 0 && t > m.tried - 0.25) type(ctx, count === 1 ? '1 TRY' : `${count} TRIES`, 96, 232, { size: 150, color: '#ffe9c4', a: label * lin(m.tried - 0.25, m.tried, t) });
  // the hand of a human at the edge of the tray
  const grabs = q4(lin(m.human - 0.36, m.human, t));
  if (grabs > 0) { // four fingers over the front rim, the arm comes from the lower right
    const [x, y] = onTray(cam, [1.3, 0.03, 0.27], moves);
    hand(ctx, mix(1800, x + 40, grabs), mix(1500, y + 30, grabs), 560, { look: WHO.chemist.look, pose: mixPose(POSE.reach, POSE.hook, lin(0.7, 1, grabs)), side: 'right', yaw: 176, pitch: 0.6, roll: -22, elbow: [x + 460, y + 760], l: 0.9, r: 0.15, top: 0.5, t });
  }
  gloom(ctx, 1060, 420, { near: 480, far: 1500, a: 0.55, tone: '#2a2234' });
}

// ── from inside a pot: two chemists look down on two ingredients ──
const RIM = { x: 960, y: 470, r: 560 };
const lab = () => memo('2b lab ceiling', () => plate(W / 2, H / 2, (x, y) => 0.08 + 0.8 * Math.exp(-(((x - 480) / 210) ** 2 + ((y - 90) / 150) ** 2)), [[0, '#0d2a26'], [0.4, '#1f5a4c'], [0.8, '#a9d8a8'], [1, '#fffbe0']], { grain: 0.3, seed: 249 }));
const potInside = () => art('2b pot inside', W + 200, H + 200, (c) => { // the wall of the pot round the opening, painted with the hole in it
  c.translate(100, 100);
  const hole = (q, r) => q.ellipse(RIM.x, RIM.y, r * 1.12, r * 0.82, 0, 0, 6.2832, true);
  c.save();
  c.beginPath(); c.rect(-100, -100, W + 200, H + 200); hole(c, RIM.r); c.clip('evenodd');
  form(c, box(-100, -100, W + 200, H + 200), '#8a4a34', sh(RIM.x, H + 60, RIM.x, 620, '#ffcf94', 0.65), sh(-100, 200, 420, 480, '#2a1020', 0.9), sh(W + 100, 200, W - 420, 480, '#2a1020', 0.9), sh(960, -100, 960, 90, '#2a1020', 0.8));
  c.restore();
  for (const [r, wide, colour] of [[RIM.r + 9, 20, '#ffd9a4'], [RIM.r + 30, 16, '#5a2430']]) { c.beginPath(); c.ellipse(RIM.x, RIM.y, r * 1.12, r * 0.82, 0, 0, 6.2832); c.lineWidth = wide; c.strokeStyle = colour; c.stroke(); }
});
/** One of the two ingredients: a small body with arms and legs, no face. kind 'cube' | 'drop'. side = which way it turns its back. cross 0..1 = arms folded, huff = it shakes */
function ingredient(ctx, x, y, h, kind, side, t, { cross = 1, huff = 0, wave = 0 } = {}) {
  const [base, light, dark] = kind === 'cube' ? ['#3f8f86', '#e2fff0', '#103c40'] : ['#a4577f', '#ffe0e4', '#401834'];
  put(ctx, x + 5 * huff * Math.sin(t * 38), y, h / 1000, (c) => {
    const tap = Math.max(0, Math.sin(t * 7 + (kind === 'cube' ? 0 : 2))) * 34 * cross;
    contact(c, 0, 4, 330, '#2a0f1c', 0.75, 0.18);
    for (const s of [-1, 1]) {
      const lift = s === -side ? tap : 0;
      form(c, limb([[s * 90, -300], [s * 104, -160], [s * 96, -30]], [34, 30, 28], 20), dark, sh(s * 90 - 40, 0, s * 90 + 10, 0, base, 0.6));
      form(c, (q) => q.ellipse(s * 96 + side * 40, -24 - lift * 0.6, 78, 30, (side * lift) / 200, 0, 6.29), dark, sh(0, -56, 0, -20, light, 0.4));
    }
    const lean = -side * 0.07 * cross;
    c.rotate(lean);
    if (kind === 'cube') {
      form(c, [[-270, -860], [60, -940], [270, -850], [270, -330], [-60, -240], [-270, -320]], base, sh(0, -950, 0, -560, light, 0.85), sh(280, -300, 20, -560, dark, 0.85));
      form(c, [[-270, -860], [60, -940], [270, -850], [-60, -760]], light, sh(270, -840, -60, -860, base, 0.7));
      form(c, limb([[-60, -760], [-60, -240]], [5, 5], 6), 'rgba(16,60,64,0.6)');
    } else form(c, (q) => blob(q, [[0, -980, 1], [130, -760], [262, -500], [190, -270], [0, -220], [-190, -270], [-262, -500], [-130, -760]], { k: 0.46 }), base, sh(-60, -980, 60, -560, light, 0.85), sh(230, -260, 0, -540, dark, 0.85));
    // folded arms, elbows out
    const [fx, fy] = [side * 96, -500];
    for (const s of [-1, 1]) {
      // folded they stay on its own belly, elbows inside the outline: nobody touches the other one
      const shoulder = [s * mix(236, 206, cross), -600];
      const elbow = [s * mix(330, 214, cross), mix(-400, -432, cross) - 420 * wave * (s === side ? 1 : 0)];
      const palm = [mix(s * 330, fx * 0.5 - s * 104, cross), mix(-250, fy + (s === side ? 34 : -30), cross) - 700 * wave * (s === side ? 1 : 0)];
      form(c, limb([shoulder, elbow, palm], [33, 31, 27], 34), dark, sh(0, -660, 0, -480, light, 0.5));
      form(c, circlePts(...palm, 40, 24), dark, sh(palm[0] - 40, palm[1] - 40, palm[0] + 10, palm[1], light, 0.55));
    }
  });
}
export function insidePot(ctx, t, s) {
  const m = times(s);
  const parts = q4(lin(m.stand + 0.62, m.other + 0.22, t)); // a wall grows between them: a pot of its own for each
  ctx.drawImage(lab(), -20, -20, W + 40, H + 40);
  put(ctx, 960, 96, 1, (c) => { halo(c, 0, 0, 640, '#f3ffd8', 0.6, { flat: 0.6, grain: 0.3 }); form(c, (q) => q.ellipse(0, 0, 250, 58, 0, 0, 6.29), '#fffde8'); });
  // the two of them bend over the rim, huge, from both sides
  const leans = s2(lin(m.noticed - 0.5, m.two, t));
  const wonder = 0.03 * osc(t, 1, 0, 1.5);
  put(ctx, 370 + 60 * leans, 640, 1, (c) => personF(c, 0, 1010, 1420, { ...WHO.chemist, t, turn: 0.75, nod: -0.7, arms: 'none', l: 0.1, r: 1, shade: 1 }), 0.5 + 0.08 * leans + wonder);
  put(ctx, 1550 - 60 * leans, 640, 1, (c) => personF(c, 0, 1010, 1420, { ...WHO.chemistB, t, turn: -0.75, nod: -0.7, arms: 'none', l: 1, r: 0.1, shade: 1 }), -0.5 - 0.08 * leans - wonder);
  ctx.drawImage(potInside(), -100, -100, W + 200, H + 200);
  // the floor of the pot with their two shadows, the lamp stands above us
  form(ctx, (q) => q.ellipse(960, 1070, 1180, 300, 0, 0, 6.29), '#a35c3c', sh(960, 770, 960, 1040, '#ffe2ae', 0.85));
  const gap = mix(176, 420, parts); // back to back, they lean on each other and do not look at each other
  const huff = ramp(m.stand - 0.05, m.stand + 0.15, t) * (1 - parts);
  for (const [kind, side, from] of [['cube', -1, 0.52], ['drop', 1, 0.35]]) { // they stand there from the first look into the pot. Just before they are named each gives a small hop, it lands on its sound
    const hop = 34 * Math.sin(Math.PI * lin(m.two - from, m.two - from + 0.26, t));
    const x = 960 + side * gap;
    form(ctx, (q) => blob(q, [[x - 70, 880], [x + 70, 880], [x + 110 + side * 40, 990], [x - 110 + side * 40, 990]]), 'rgba(60,22,34,0.55)');
    ingredient(ctx, x, 892 - hop, 470, kind, side, t, { cross: 1 - 0.9 * ramp(m.other, m.other + 0.3, t), huff, wave: ramp(m.other + 0.05, m.other + 0.35, t) * 0.5 });
  }
  if (parts > 0) { // the wall between the two new pots rises out of the floor
    const top = mix(1140, 430, parts);
    form(ctx, (q) => blob(q, [[900, 1200, 1], [908, top + 40], [930, top], [990, top], [1012, top + 40], [1020, 1200, 1]], { k: 0.4 }), '#b0643c', sh(890, 0, 950, 0, '#ffd9a4', 0.8), sh(1026, 0, 970, 0, '#3c1a24', 0.8));
    form(ctx, (q) => q.ellipse(960, top + 4, 34, 11, 0, 0, 6.29), '#ffd9a4');
  }
  gloom(ctx, 960, 480, { near: 480, far: 1350, a: 0.5, tone: '#35242c' });
}

// ── seven pots, weeks later ──
const TEAL = { base: '#2f6f78', light: '#e6fff2', dark: '#0d2c38' };
const SEVEN = Array.from({ length: 7 }, (_, i) => [-1.62 + i * 0.92, 0, 0.55 - i * 0.5]);
const GREY = 4;
/** Where the grey smoke stands on the screen, for the way to the curtain */
export const sevenSmoke = (t, s) => { const [x, y, k] = sevenView(t, times(s)).put(SEVEN[GREY]); return [x, y - 1.35 * k]; };
const lidTimes = (m) => SEVEN.map((_, i) => m.worked - 0.05 + i * 0.27);
const sevenView = (t, m) => { const u = lin(m.weeks - 0.4, m.e, t); return camera({ eye: [mix(-1.62, -1.08, u), 0.82, mix(3.42, 3.08, u)], at: [0.62, 0.42, -0.6], f: 1360, cx: 960, cy: 600 }); };
export function sevenPots(ctx, t, s) {
  const m = times(s);
  const cam = sevenView(t, m);
  const lids = lidTimes(m);
  const light = lids.reduce((sum, at, i) => sum + (i === GREY ? 0 : lin(at, at + 0.35, t)), 0) / 6;
  const { face } = cam;
  form(ctx, box(-80, -80, W + 160, H + 160), '#10303a');
  // tiles behind the stove, the gold of the open pots lies on them
  face(ctx, [[-6, -0.4, -4], [9, -0.4, -4], [9, 4, -4], [-6, 4, -4]], '#1c4b56', cam.sh([1.4, 0.3, -4], [1.4, 3, -4], '#4f8f8e', 0.55));
  for (let y = 0; y < 4; y += 0.42) face(ctx, [[-6, y, -3.99], [9, y, -3.99], [9, y + 0.018, -3.99], [-6, y + 0.018, -3.99]], 'rgba(8,28,36,0.55)');
  for (let x = -6; x < 9; x += 0.42) face(ctx, [[x, -0.4, -3.99], [x + 0.018, -0.4, -3.99], [x + 0.018, 4, -3.99], [x, 4, -3.99]], 'rgba(8,28,36,0.55)');
  face(ctx, [[-6, -0.01, -4], [9, -0.01, -4], [9, -0.01, 3], [-6, -0.01, 3]], '#214650', cam.sh([3, 0, -4], [0, 0, -0.5], '#6fa9a0', 0.5), cam.sh([-1, 0, 2.6], [0, 0, 0], '#081c24', 0.8));
  SEVEN.forEach(([X, Y, Z], i) => { // each open pot lights its own piece of the wall
    if (i === GREY) return;
    const on = lin(lids[i], lids[i] + 0.3, t);
    if (on <= 0) return;
    const [x, y, k] = cam.put([X, Y + 0.62, Z]);
    halo(ctx, x, y - 0.55 * k, 1.05 * k, GOLD.base, 0.42 * on * (0.92 + 0.08 * Math.sin(t * 6 + i)), { flat: 1.35, grain: 0.3 });
  });
  for (let i = 6; i >= 0; i--) {
    const [x, y, k] = cam.put(SEVEN[i]);
    const size = (0.78 * k) / 200;
    const since = t - lids[i];
    const good = i !== GREY;
    form(ctx, (q) => q.ellipse(x - 26 * size, y + 16 * size, 128 * size, 30 * size, 0, 0, 6.29), 'rgba(4,16,22,0.6)');
    const open = since > 0;
    if (open && good) halo(ctx, x, y - 130 * size, 240 * size, GOLD.base, 0.75 * lin(0, 0.25, since), { grain: 0.2 });
    ctx.drawImage(potArt(!open, open && good ? 'gold' : 'dark', TEAL, 'teal'), x - 165 * size, y - 226 * size, 330 * size, 260 * size);
    if (!open) { const rattle = lin(-0.5, -0.02, since) * Math.sin(t * 46 + i) * 3 * size; if (since > -0.5) { ctx.save(); ctx.globalAlpha *= 1; ctx.drawImage(lidArt(TEAL, 'teal'), x - 130 * size + rattle, y - 210 * size - Math.abs(rattle), 260 * size, 130 * size); ctx.restore(); } } else {
      if (good) {
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        form(ctx, [[x - 84 * size, y - 122 * size], [x + 84 * size, y - 122 * size], [x + 190 * size, y - 640 * size], [x - 190 * size, y - 640 * size]], null, sh(x, y - 122 * size, x, y - 600 * size, GOLD.light, 0.6 * lin(0, 0.3, since)));
        ctx.restore();
      } else smoke(ctx, x, y - 130 * size, 250 * size, (since % 2.6) + 0.12, { seed: 5, a: Math.min(1, since * 3) });
      const fly = q4(lin(-0.03, 0.55, since)); // it lets go softly, or it would be up there from one frame to the next
      const [lx, ly] = [x + 150 * size * fly, y - 126 * size - 205 * size * fly + 6 * size * osc(t, 1, i, 1.6)];
      put(ctx, lx, ly, size, (c) => c.drawImage(lidArt(TEAL, 'teal'), -130, -84, 260, 130), 0.5 * fly);
    }
  }
  const u = xo(lin(m.six - 0.1, m.six + 0.3, t));
  if (u > 0) type(ctx, '6 OF 7', 1560, 262 - 30 * (1 - u), { size: 210, align: 'center', color: '#ffeebf', a: u });
  gloom(ctx, 860, 520, { near: mix(420, 700, light), far: 1600, a: mix(0.62, 0.42, light), tone: '#143642' });
}

// ── the ways ──
/** The four lids of the jars, seen from above, become the first four holes through which the stove is there */
export const jarsToPots = way(0.42, 1.15, (ctx, u, { t, s, next }) => {
  const m = times(next);
  const e = q4(lin(0.05, 0.98, u));
  placed(ctx, (c) => recipe(c, t, s), 1 + 0.5 * e, [960, 380], [960, 380 + 120 * e]);
  const cam = stoveView(t, m);
  const picture = page(1, (c) => stoveScene(c, t, next));
  const k = 1 + 0.5 * e;
  const discs = jarLids(t, s).map(([x, y], i) => {
    const from = [960 + (x - 960) * k, 380 + 120 * e + (y - 380) * k];
    const to = cam.put(potSpot(5 + i * 4, 2));
    return [mix(from[0], to[0], e), mix(from[1], to[1], e), grow(100, 1250, lin(0.12, 1, e) ** 1.5) * lin(0, 0.08, u)];
  });
  const path = (more) => (c) => discs.forEach(([x, y, r]) => { c.moveTo(x + (r + more), y); c.ellipse(x, y, r + more, (r + more) * 0.86, 0, 0, 6.2832); });
  ctx.save(); ctx.globalAlpha *= 1 - lin(0.55, 0.85, u); form(ctx, path(16), '#e6b98a'); ctx.restore();
  through(ctx, path(0), picture);
});
/** Into the smoke and through it into a pot */
export const intoThePot = way(0.0, 1.25, (ctx, u, { t, s, next }) => {
  const e = q4(lin(0, 0.95, u));
  const at = [980, 610];
  placed(ctx, (c) => stoveScene(c, t, s), grow(1, 5, e), at, [mix(at[0], 960, e), mix(at[1], 540, e)]);
  // the smoke stays a wreath round the mouth of the pot: it opens with it and leaves over the edges of the picture
  const wide = s2(lin(0.26, 0.96, u)); // soft, or it bursts open within three frames and looks like a cut
  const opens = grow(1, 9, wide);
  const wreath = 0.9 * Math.min(1, u * 9) * (1 - lin(0.62, 0.9, u));
  if (wreath > 0) {
    ctx.save();
    ctx.globalAlpha *= wreath;
    ctx.drawImage(page(2, (c) => { // painted as one cloud, so the puffs do not show through each other
      for (let i = 0; i < 11; i++) {
        const b = lin(0.02 + 0.012 * ((i * 5) % 11), 0.4 + 0.012 * ((i * 5) % 11), u);
        if (b <= 0) continue;
        const a = i * 0.5712 + 0.5 * u;
        const r = (66 + 18 * ((i * 7) % 4)) * Math.sqrt(b) * opens ** 0.55;
        const [x, y] = [960 + (150 * opens + 40 * b) * Math.cos(a), 530 + (112 * opens + 34 * b) * Math.sin(a)];
        form(c, circlePts(x, y, r, 50), '#8d8492', sh(x - r * 0.8, y - r, x + r * 0.3, y, '#ded5d6', 0.7));
      }
    }), 0, 0);
    ctx.restore();
  }
  const hole = swelling(Array.from({ length: 60 }, (_, i) => [960 + 130 * Math.cos((i / 60) * 6.283), 520 + 96 * Math.sin((i / 60) * 6.283)]), wide);
  const shown = lin(0.26, 0.38, u);
  if (shown > 0) { const k = mix(0.55, 1, s2(lin(0.26, 1, u))); through(ctx, hole, page(1, (c) => placed(c, (q) => insidePot(q, t, next), k, [960, 520], [960, 520])), shown); }
});
/** The two pots stand side by side, the camera draws back, and there are seven */
export const twoToSeven = way(0.5, 1.2, (ctx, u, { t, s, next }) => {
  const m = times(next);
  const e = q4(lin(0.02, 0.98, u));
  const cam = sevenView(t, m);
  const [x, y, k] = cam.put(SEVEN[1]);
  const size = (0.78 * k) / 200;
  const target = [x, y - 122 * size];
  placed(ctx, (c) => sevenPots(c, t, next), grow(7.2, 1, e), target, [mix(960, target[0], e), mix(520, target[1], e)]);
  // what we saw lies in the mouth of the second pot and gets smaller with it
  const kk = grow(1, (88 * size) / 640, e);
  const c0 = [mix(960, target[0], e), mix(540, target[1], e)];
  // its outline begins as the picture itself and rounds off into the mouth, never larger than what is painted
  const [wide, high] = [mix(962 * kk, 88 * size, e), mix(562 * kk, 27 * size, e)];
  const square = mix(0.02, 1, s2(lin(0.02, 0.42, u)));
  const bend = (v) => Math.sign(v) * Math.abs(v) ** square;
  const mouth = (more) => Array.from({ length: 120 }, (_, i) => { const a = (i / 120) * 6.2832; return [c0[0] + (wide + more) * bend(Math.cos(a)), c0[1] + (high + more) * bend(Math.sin(a))]; });
  ctx.save();
  ctx.globalAlpha *= 1 - lin(0.7, 0.92, u);
  form(ctx, mouth(mix(26, 6, e)), '#cfe9dc');
  inside(ctx, mouth(0), (c) => { form(c, box(-400, -400, W + 800, H + 800), '#5a2a22'); placed(c, (q) => insidePot(q, t, s), kk, [960, 540], c0); });
  ctx.restore();
});
