// Rows 2.33 and 2.34, one hall: thirty-nine people on three steps, a round plaster on every arm. Then the camera backs away through the goal and its net,
// and there you stand between the posts, your gloves up to the elbows, and wait for the ball with the spikes.
// Metres. The hall runs away from us along −Z, the high windows are its far wall, so every shadow comes towards us. The people sit along its left wall.
import {
  art, bk, blob, circlePts, flatLook, form, H, halo, limb, lin, mix, osc, personF, personS, q4, s2, scaled, sh, type, W,
} from '../../../../bausatz/index.mjs';
import { crowd, WHO } from './look.mjs';
import { arm, between, box, camera, flatOn, gloom, grow, heard, page, put, ramp, shadowOn, way } from './s2b_parts.mjs';
import { leaves, onScreen, portrait, virus } from './s2b_family.mjs';

const FAR = -9.4;
const [LEFT, RIGHT, TOP] = [-5.7, 5.2, 6.6];
const WOOD = { base: '#a8713c', light: '#ffe3a2', dark: '#3a2230' };
const TEAL = { base: '#27686a', light: '#d9f0c4', dark: '#0f2c38' };

// ── the camera: along the benches, then backwards through the goal ──
const BENCH = { eye: [-1.35, 1.5, 6.3], at: [-2.62, 1.45, 0], f: 1080, cy: 560 };
const BENCH_LATE = { eye: [-0.95, 1.42, 6.75], at: [-2.45, 1.45, 0], f: 1080, cy: 560 };
const GOAL = { eye: [0.5, 0.72, 12.3], at: [0.12, 1.28, 0], f: 1330, cy: 520 };
const GOAL_LATE = { eye: [0.34, 0.7, 11.9], at: [0.12, 1.28, 0], f: 1330, cy: 520 };
const PLANE = 7.9; // where the goal stands
const times = (s) => {
  const [a, b] = [heard(s, '2.33'), heard(s, '2.34')];
  return { start: s.r('2.33') - 0.3, people: a('people'), fine: a('fine'), whether: b('whether'), protects: b('protects'), you: b('you'), test: b('next test'), e: s.r('2.35') };
};
function viewAt(t, m) {
  const go = s2(lin(m.whether - 0.42, m.protects + 0.12, t));
  return camera(between(between(BENCH, BENCH_LATE, lin(m.start, m.whether, t)), between(GOAL, GOAL_LATE, s2(lin(m.protects, m.e + 0.4, t))), go));
}

// ── the hall ──
const windows = Array.from({ length: 5 }, (_, i) => LEFT + 0.7 + i * 2.02);
function hall(ctx, cam) {
  const { face } = cam;
  form(ctx, box(-80, -80, W + 160, H + 160), '#241a2c');
  // floor. Its light is measured on the screen, from where it meets the far wall down to our feet
  const edge = cam.put([0, 0, FAR])[1];
  face(ctx, [[LEFT, 0, FAR], [RIGHT, 0, FAR], [RIGHT, 0, 14], [LEFT, 0, 14]], '#8a5630', sh(0, edge, 0, edge + 420, '#ffe9b2', 0.95), sh(0, H + 40, 0, edge + 120, '#2f1a2a', 0.85));
  windows.forEach((x, i) => { // the light of every window lies on the floor and reaches for us
    const lean = (x + 0.8) * 0.12;
    face(ctx, [[x, 0.002, FAR], [x + 1.5, 0.002, FAR], [x + 1.5 + lean * 6, 0.002, 4.5], [x - 0.2 + lean * 6, 0.002, 4.5]], null, sh(0, edge, 0, edge + (i % 2 ? 330 : 420), '#fff3cc', 0.75));
  });
  for (let i = 0; i < 12; i++) { const x = LEFT + 1.9 + i * 0.75; face(ctx, [[x, 0.003, FAR], [x + 0.012, 0.003, FAR], [x + 0.02, 0.003, 13], [x, 0.003, 13]], 'rgba(58,30,34,0.5)'); }
  const court = (points, colour) => face(ctx, points, colour, cam.sh([0, 0, FAR], [0, 0, 5], '#fffbe6', 0.8));
  court([[-3, 0.004, PLANE], [3, 0.004, PLANE], [3, 0.004, PLANE - 0.07], [-3, 0.004, PLANE - 0.07]], '#d9d6b8');
  const arc = Array.from({ length: 31 }, (_, i) => { const a = Math.PI * (i / 30); return [Math.cos(a), Math.sin(a)]; });
  const ring3 = (r, wide) => [...arc.map(([c, d]) => [c * r, 0.004, PLANE - d * r * 1.25]), ...[...arc].reverse().map(([c, d]) => [c * (r - wide), 0.004, PLANE - d * (r - wide) * 1.25])];
  court(ring3(3.7, 0.08), '#7fb0a4');
  // left and right wall, wood below, plaster above
  for (const [x, turn] of [[LEFT, 1], [RIGHT, -1]]) {
    face(ctx, [[x, 0, FAR], [x, 0, 14], [x, 2.9, 14], [x, 2.9, FAR]], WOOD.base, cam.sh([x, 1, FAR], [x, 1, FAR + 6], WOOD.light, 0.85), cam.sh([x, 1, 8], [x, 1, -3], WOOD.dark, 0.95));
    face(ctx, [[x, 2.9, FAR], [x, 2.9, 14], [x, TOP, 14], [x, TOP, FAR]], TEAL.base, cam.sh([x, 4, FAR], [x, 4, FAR + 6], TEAL.light, 0.8), cam.sh([x, 4, 7], [x, 4, -3], TEAL.dark, 0.95));
    for (let z = FAR + 1.2; z < 12; z += 1.2) face(ctx, [[x + 0.01 * turn, 0, z], [x + 0.01 * turn, 0, z + 0.03], [x + 0.01 * turn, 2.9, z + 0.03], [x + 0.01 * turn, 2.9, z]], 'rgba(48,24,34,0.55)');
    face(ctx, [[x + 0.02 * turn, 2.86, FAR], [x + 0.02 * turn, 2.86, 14], [x + 0.02 * turn, 2.98, 14], [x + 0.02 * turn, 2.98, FAR]], '#e2bd7a', cam.sh([x, 3, 6], [x, 3, -4], '#4c2c34', 0.9));
  }
  // the far wall with its windows
  face(ctx, [[LEFT, 0, FAR], [RIGHT, 0, FAR], [RIGHT, TOP, FAR], [LEFT, TOP, FAR]], '#2c5a5c', cam.sh([0, 0, FAR], [0, 2.4, FAR], '#7c4a34', 0.8));
  const [gx, gy, k] = cam.put([0, 3.6, FAR]);
  for (const x of windows) {
    face(ctx, [[x, 1.3, FAR + 0.02], [x + 1.6, 1.3, FAR + 0.02], [x + 1.6, 5.9, FAR + 0.02], [x, 5.9, FAR + 0.02]], '#fff0c2', cam.sh([x, 5.9, FAR], [x, 2.4, FAR], '#d3efe0', 0.8));
    for (const [x0, x1, y0, y1] of [[x + 0.76, x + 0.84, 1.3, 5.9], [x, x + 1.6, 2.75, 2.83], [x, x + 1.6, 4.3, 4.38]]) face(ctx, [[x0, y0, FAR + 0.03], [x1, y0, FAR + 0.03], [x1, y1, FAR + 0.03], [x0, y1, FAR + 0.03]], '#8f8a6c');
  }
  halo(ctx, gx, gy, 7.2 * k, '#ffdf9a', 0.5, { flat: 0.7, grain: 0.3 });
  // ceiling with its beams
  face(ctx, [[LEFT, TOP, FAR], [RIGHT, TOP, FAR], [RIGHT, TOP, 14], [LEFT, TOP, 14]], '#4a3140', cam.sh([0, TOP, FAR], [0, TOP, -2], '#ffdca0', 0.7), cam.sh([0, TOP, 6], [0, TOP, -4], '#1c1428', 0.9));
  for (let z = FAR + 1.5; z < 11; z += 2.4) face(ctx, [[LEFT, TOP - 0.45, z], [RIGHT, TOP - 0.45, z], [RIGHT, TOP, z], [LEFT, TOP, z]], '#2a1c30');
}

// ── the thirty-nine ──
const SEATS = [];
for (let row = 0; row < 13; row++) for (let step = 0; step < 3; step++) SEATS.push({ row, step, i: SEATS.length, x: -3.3 - step * 0.78, y: step * 0.45, z: 4.35 - row * 0.86 - (step % 2) * 0.3 });
SEATS.sort((a, b) => a.z - b.z || a.x - b.x);
const HIGH = 1.72;
/** Who does something of their own: k = place on the bench */
const DOES = { 4: 'yawn', 6: 'knit', 9: 'cards', 12: 'cards back', 10: 'yawn', 15: 'knit', 22: 'yawn' };
const ARM = [-14, -664]; // where the plaster sits on a sleeve, in units of the body
const DROP = 208;
/** A round plaster, r in the units of the ground it is drawn on */
function plaster(c, x, y, r) {
  form(c, circlePts(x + r * 0.1, y + r * 0.16, r * 1.04, 28), 'rgba(22,12,26,0.5)');
  form(c, circlePts(x, y, r, 36), '#efe4cb', sh(x - r, y - r, x + r * 0.4, y + r * 0.2, '#ffffff', 0.8), sh(x + r, y + r, x, y, '#b59a8c', 0.6));
  form(c, circlePts(x, y, r * 0.42, 24), '#cdbda4', sh(x - r * 0.4, y - r * 0.4, x + r * 0.2, y, '#f7efdc', 0.7));
}
const sitter = (i, pose) => art(`2b gym sitter ${i} ${pose}`, 720, 1040, (c) => {
  c.translate(280, 1000);
  const who = crowd(i + 3);
  personS(c, 0, 0, 1000, { ...who, sit: 1, lean: [-0.25, 0.1, -0.1, 0.25][i % 4], nod: [-0.15, 0.1, -0.5, 0.15][(i * 3) % 4], turn: [1, 0.72, 0.9, 0.5][(i * 5) % 4], arms: pose === 'still' ? 'desk' : 'none', l: 0.12, r: 1, shade: 0.8, front: 0.6 });
}, 0.62);
/** One of them at [x, y, z]. on 0..1 = the plaster is stuck to the sleeve */
function person(ctx, cam, seat, t, on) {
  const [x, y, k, depth] = cam.put([seat.x, seat.y, seat.z]);
  if (depth < 0.45 || x < -900 || x > W + 700) return;
  const does = DOES[seat.i];
  const who = crowd(seat.i + 3);
  const breathes = 3.4 * osc(t, 1, seat.i * 2.1, 1.1);
  put(ctx, x, y, (k * HIGH) / 1000, (c) => {
    c.drawImage(sitter(seat.i, does ? 'busy' : 'still'), -280, -1000 - breathes * 0.6, 720, 1040 + breathes * 0.6);
    const near = [-16, -556 - breathes];
    if (does === 'yawn') { // stretches, the back of the hand in front of the mouth
      const u = s2(0.5 + 0.5 * Math.sin(t * 1.5 + seat.i));
      reachArm(c, who.look, near, [mix(120, 88, u), mix(-560, -706, u)], 1);
    } else if (does === 'knit') {
      const beat = Math.sin(t * 7 + seat.i);
      form(c, (q) => blob(q, [[96, -440], [250, -446], [272, -330], [216, -226 + 12 * osc(t, 1, 2, 1.4)], [120, -236], [100, -330]]), '#7f3f63', sh(270, -440, 160, -330, '#ffd2ae', 0.8), sh(100, -230, 170, -380, '#2c1230', 0.8));
      for (let j = 0; j < 5; j++) form(c, limb([[106 + j * 2, -420 + j * 40], [262, -424 + j * 42]], [3, 3], 6), '#4e2142');
      for (const s of [-1, 1]) form(c, limb([[176 + s * 14 * beat, -442], [176 + s * 96, -560 + s * 16 * beat]], [6, 4], 6), '#f3e3bd');
      reachArm(c, who.look, near, [150 + 8 * beat, -452], 1);
    } else if (does) { // two of them play cards across the row between them
      const throwIt = Math.max(0, Math.sin(t * 2.2 + (does === 'cards' ? 0 : 3)));
      reachArm(c, who.look, near, [166 + 70 * throwIt, -520 + 30 * throwIt], 1);
      for (let j = 0; j < 4; j++) put(c, 196 + 70 * throwIt, -520 + 30 * throwIt, 1, (q) => form(q, box(-26, -98, 52, 84), '#efe3c6', sh(26, -100, -20, -30, '#ffffff', 0.7), sh(-26, 0, 10, -60, '#a88a86', 0.5)), -0.5 + j * 0.3);
    }
    if (on > 0) plaster(c, ARM[0], ARM[1] + DROP - breathes, 44 * bk(on, 2.2));
  });
}
const reachArm = (c, look, from, to, bend) => arm(c, look, from, to, { bend, rim: 1, lit: 0.9 });
function benches(ctx, cam, t, on) {
  const { face } = cam;
  for (let step = 2; step >= 0; step--) {
    const [x1, y] = [-2.96 - step * 0.78, step * 0.45 + 0.44];
    face(ctx, [[x1 - 0.82, y, -7.2], [x1, y, -7.2], [x1, y, 5.4], [x1 - 0.82, y, 5.4]], '#c18a4c', cam.sh([x1, y, -8], [x1, y, 0], '#ffeab4', 0.9), cam.sh([x1, y, 6], [x1, y, 0], '#4a2a34', 0.75));
    face(ctx, [[x1, y - 0.45, -7.2], [x1, y - 0.45, 5.4], [x1, y, 5.4], [x1, y, -7.2]], '#6d4230', cam.sh([x1, y, -8], [x1, y, -2], '#e9b46c', 0.7), cam.sh([x1, y - 0.45, 5], [x1, y - 0.45, -2], '#24142a', 0.9));
  }
  SEATS.forEach((seat) => {
    const [x, y, k, depth] = cam.put([seat.x + 0.2, seat.y + 0.01, seat.z]);
    if (depth > 0.5) form(ctx, (q) => q.ellipse(x + 0.1 * k, y + 0.05 * k, 0.4 * k, 0.09 * k, 0.1, 0, 6.29), 'rgba(28,14,30,0.55)');
    person(ctx, cam, seat, t, on(seat));
  });
}
/** Where the plaster of a seat lies on the screen: [x, y, r] */
const plasterAt = (cam, seat) => { const [x, y, k] = cam.put([seat.x, seat.y, seat.z]); const u = (k * HIGH) / 1000; return [x + ARM[0] * u, y + (ARM[1] + DROP) * u, 44 * u]; };

// ── the board under the ceiling: it says 39 PEOPLE, later it turns over ──
function board(ctx, cam, t, m) {
  const [z, y0, high, wide] = [-0.6, 3.05, 1.5, 6.1];
  const x0 = -1.6 - 1.3;
  const flip = s2(lin(m.test - 0.18, m.test + 0.3, t));
  for (const x of [x0 + 0.6, x0 + wide - 0.6]) cam.face(ctx, [[x, y0 + high, z], [x + 0.04, y0 + high, z], [x + 0.04, TOP, z], [x, TOP, z]], '#1c1428');
  const squash = Math.abs(Math.cos(Math.PI * flip));
  flatOn(ctx, cam, [x0, y0 + high, z], [1, 0, 0], [0, -1, 0], (c) => {
    c.translate(0, (high * 1000) / 2);
    c.scale(1, Math.max(0.02, squash));
    c.translate(0, (-high * 1000) / 2);
    form(c, (q) => q.roundRect(0, 0, wide * 1000, high * 1000, 110), '#1d2f3a', sh(0, -100, 0, 800, '#6d8f86', 0.5), sh(0, 1700, 0, 700, '#0b1420', 0.8));
    form(c, (q) => q.roundRect(90, 90, wide * 1000 - 180, high * 1000 - 180, 60), '#122028');
    const text = flip < 0.5 ? '39 PEOPLE' : 'NEXT TEST';
    const a = flip < 0.5 ? lin(m.people - 0.12, m.people + 0.2, t) : 1;
    if (a > 0) type(c, text, wide * 500, 1090, { size: 1000, align: 'center', color: flip < 0.5 ? '#ffe9b8' : '#e6fbf2', a, sp: 14 });
  });
}

// ── the shooter, the ball, the goal and you ──
const BALL = { x: 0.62, z: 2.1, r: 0.3 };
function shooter(ctx, cam, t, m) {
  // three steps of a run-up on the spot: he rocks, leans in, and waits for a whistle
  const rock = Math.sin(t * 3.4);
  const ready = ramp(m.you, m.test, t);
  const at = [1.95 - 0.2 * ready, 0, -0.9 + 0.5 * ready + 0.08 * rock];
  const who = crowd(17);
  const options = { ...who, t, amp: 0.34 + 0.12 * rock, ph: 0.1 + 0.05 * rock + 0.15 * ready, lean: -8 * ready, l: 1, r: 1, shade: 1, short: 1 };
  shadowOn(ctx, cam, at, 1.9, [-1.2, 4.05], (c) => personF(c, 0, 0, 1000, { ...options, look: flatLook('#24121f') }), 0.62);
  const [x, y, k] = cam.put(at);
  personF(ctx, x, y, 1.9 * k, options);
  const [bx, by, bk1] = cam.put([BALL.x, 0, BALL.z]);
  form(ctx, (q) => blob(q, [[bx - 0.34 * bk1, by], [bx + 0.1 * bk1, by - 0.07 * bk1], [bx + 0.3 * bk1, by + 0.02 * bk1], [bx - 0.3 * bk1, by + 0.5 * bk1], [bx - 0.9 * bk1, by + 0.55 * bk1]]), 'rgba(36,18,31,0.6)');
  scaled(ctx, bx, by - BALL.r * bk1 * 0.98, (BALL.r * bk1) / 130, (c) => virus(c, 0, 0, 130, { tone: 'sars', seed: 0, turn: 0.04 * osc(t, 1, 1, 2) }));
}
const YOU = { x: -0.72, z: PLANE - 0.55, h: 1.78 };
function keeper(ctx, cam, t, m) {
  // we back away right past you: you step in from the left, or you would fill the picture from one frame to the next
  const steps = -2.3 * (1 - s2(lin(0.4, 3.4, cam.depth([YOU.x, 0, YOU.z]))));
  const shift = steps + 0.07 * Math.sin(t * 2.3) * ramp(m.protects, m.you, t);
  const [x, y, k, depth] = cam.put([YOU.x + shift, 0, YOU.z]);
  if (depth < 0.4) return;
  const crouch = ramp(m.protects, m.you + 0.2, t);
  shadowOn(ctx, cam, [YOU.x + shift, 0.005, YOU.z], YOU.h, [-0.05, Math.min(2, Math.max(0.1, (depth - 0.5) / YOU.h))], (c) => form(c, (q) => blob(q, [[-130, 0, 1], [-160, -500], [-110, -800], [0, -1000], [110, -800], [160, -500], [130, 0, 1]]), '#24121f'), 0.6);
  scaled(ctx, x, y, (k * YOU.h) / 1000, (c) => {
    const dip = 34 * crouch + 5 * osc(t, 1, 0, 2.6);
    const [sway, wide] = [10 * Math.sin(t * 2.3), mix(170, 268, crouch)];
    personF(c, 0, 0, 1000, { ...WHO.you, t, back: 1, away: 1, arms: 'none', sit: 0.16 * crouch, lean: sway, l: 0.9, r: 1, shade: 1, nod: -0.1 });
    for (const s of [-1, 1]) {
      const shoulder = [s * 98 + sway, -768 + dip];
      const palm = [s * wide + sway, mix(-520, -700, crouch) + dip + 8 * osc(t, 1, s, 3)];
      arm(c, WHO.you.look, shoulder, palm, { bend: s, rim: s, lit: 0.9 });
      glove(c, shoulder, palm, s);
      if (s < 0) { // the same round plaster as everybody else
        const on = [mix(shoulder[0], palm[0], 0.2) - 20, mix(shoulder[1], palm[1], 0.2) + 56];
        plaster(c, on[0], on[1], 36);
      }
    }
  });
}
/** A keeper's glove as big as a pan, its cuff runs up to the elbow */
function glove(c, [ax, ay], [x, y], s) {
  const elbow = [mix(ax, x, 0.5) + s * 76, mix(ay, y, 0.5) + 74];
  const turn = Math.atan2(y - elbow[1], x - elbow[0]) + Math.PI / 2;
  form(c, limb([elbow, [mix(elbow[0], x, 0.5), mix(elbow[1], y, 0.5)], [x, y]], [54, 44, 38], 30), '#e8e1cf', sh(x + s * 60, 0, x - s * 10, 0, '#ffffff', 0.7), sh(elbow[0], elbow[1] + 60, x, y, '#6a5a78', 0.8));
  put(c, x, y, 1.18, (q) => {
    form(q, (z) => blob(z, [[-46, 30], [-52, -30], [-20, -56], [22, -56], [52, -30], [46, 30], [0, 46]]), '#2f7f78', sh(0, -60, 0, 20, '#c9f2dc', 0.7), sh(0, 60, 0, -10, '#123a40', 0.8));
    [-39, -13, 13, 39].forEach((fx, i) => form(q, limb([[fx, -36], [fx * 1.24, [-98, -114, -112, -92][i]]], [15, 14], 14), '#e8e1cf', sh(fx - 14, 0, fx + 8, 0, '#ffffff', 0.6), sh(fx + 16, 0, fx - 2, 0, '#8f7f94', 0.6)));
    form(q, limb([[-s * 40, 2], [-s * 84, -30]], [16, 14], 14), '#e8e1cf', sh(0, -50, 0, 10, '#ffffff', 0.6));
  }, turn);
}
const [POST, BAR_Y, DEEP] = [2.55, 2.5, 1.3];
/** White frame of the goal, behind it the net, nearest to us. u 0..1 = the frame has folded up (see the way into the kitchen) */
function goal(ctx, cam, t) {
  const { put: at } = cam;
  const rope = (points, wide, colour) => {
    const seen = points.map(at);
    if (seen.some((p) => p[3] < 0.25)) return;
    ctx.save();
    ctx.strokeStyle = colour;
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(0.7, wide * seen[Math.floor(seen.length / 2)][2]);
    ctx.beginPath();
    seen.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
    ctx.restore();
  };
  const back = (u, v) => { // the net at the back, it hangs in a soft belly
    const belly = 0.16 * Math.sin(Math.PI * u) * Math.sin(Math.PI * Math.min(1, v * 1.2)) + 0.012 * Math.sin(t * 1.7 + u * 6 + v * 3);
    return [mix(-POST, POST, u), mix(BAR_Y - 0.1, 0.02, v), PLANE + mix(0.75, DEEP, v) + belly];
  };
  const steps = Array.from({ length: 13 }, (_, i) => i / 12);
  if (cam.eye[2] < PLANE + DEEP + 0.5) return;
  for (let i = 0; i <= 34; i++) rope(steps.map((v) => back(i / 34, v)), 0.011, i % 2 ? 'rgba(236,226,196,0.62)' : 'rgba(214,206,186,0.5)');
  for (let j = 0; j <= 17; j++) rope(Array.from({ length: 25 }, (_, i) => back(i / 24, j / 17)), 0.011, 'rgba(236,226,196,0.52)');
}
function posts(ctx, cam) {
  const bar = (a, b, r) => {
    const [p, q] = [cam.put(a), cam.put(b)];
    if (p[3] < 0.3 || q[3] < 0.3) return;
    const flat = Math.abs(p[0] - q[0]) > Math.abs(p[1] - q[1]);
    const steps = flat ? [sh(0, p[1] - r * p[2], 0, p[1] + r * 0.4 * p[2], '#fffdf0', 0.6), sh(0, p[1] + r * p[2], 0, p[1] - r * 0.6 * p[2], '#5d5470', 0.9)] : [sh(p[0] + r * p[2], 0, p[0] - r * p[2], 0, '#5d5470', 0.7)];
    form(ctx, limb([p.slice(0, 2), q.slice(0, 2)], [r * p[2], r * q[2]], 8), '#dcd4c4', ...steps);
  };
  bar([-POST, 0, PLANE], [-POST, BAR_Y, PLANE], 0.05);
  bar([POST, 0, PLANE], [POST, BAR_Y, PLANE], 0.05);
  bar([-POST - 0.04, BAR_Y, PLANE], [POST + 0.04, BAR_Y, PLANE], 0.055);
}

/** on(seat) 0..1 = has the plaster on. Rows 2.33 and 2.34 in one go */
export function gym(ctx, t, s, { on = () => 1 } = {}) {
  const m = times(s);
  const cam = viewAt(t, m);
  hall(ctx, cam);
  board(ctx, cam, t, m);
  benches(ctx, cam, t, on);
  shooter(ctx, cam, t, m); // he stands there from the beginning, far away
  if (t > m.whether - 0.4) {
    if (cam.eye[2] > PLANE + 0.4) posts(ctx, cam);
    keeper(ctx, cam, t, m);
    goal(ctx, cam, t);
  }
  const [x, y] = cam.put([0.4, 2.6, FAR]);
  gloom(ctx, x, y, { near: 360, far: 1500, a: mix(0.5, 0.62, ramp(m.whether, m.protects, t)), tone: '#3a2a4c' });
}

/** The opening of the goal on the screen: [left, top, right, bottom], for the way into the kitchen */
export function goalOnScreen(t, s) {
  const cam = viewAt(t, times(s));
  const [a, b] = [cam.put([-POST, BAR_Y, PLANE]), cam.put([POST, 0, PLANE])];
  return [a[0], a[1], b[0], b[1]];
}
/** The painting is pulled up out of the picture. The balls of the family slip out of it under its lower edge, each from its own place behind chair, curtain and frame, shrink and land as plasters on the arms */
export const ballsToPlasters = way(0.32, 1.12, (ctx, u, { t, s, next, start }) => {
  const m = times(next);
  const cam = viewAt(t, m);
  const now = t - start;
  const seats = SEATS.filter((seat) => { const [x, y, r] = plasterAt(cam, seat); return x > -40 && x < W + 40 && y > 0 && r > 5; }).sort((a, b) => plasterAt(cam, b)[2] - plasterAt(cam, a)[2]);
  const balls = onScreen(t, s).sort((a, b) => b.r - a.r).slice(0, seats.length);
  const goal2 = new Map(balls.map((ball, i) => [seats[i].i, i]));
  const lands = (i) => 0.62 + 0.018 * i;
  gym(ctx, t, next, { on: (seat) => (goal2.has(seat.i) ? (now > lands(goal2.get(seat.i)) ? 1 : 0) : lin(0.62 + 0.006 * seat.i, 0.8 + 0.006 * seat.i, now)) });
  // where everybody is right now, on the screen
  const places = new Map(balls.map((ball, i) => {
    const [x, y, r] = plasterAt(cam, seats[i]);
    const go = q4(lin(0.04 + 0.01 * i, lands(i), now));
    return [ball.seed, { ball, go, there: now > lands(i), size: grow(ball.r * ball.k, r, go), x: mix(ball.x, x, go), y: mix(ball.y, y, go) + 90 * Math.sin(Math.PI * go) * (i % 2 ? 1 : 0.4), turn: 2 * go * (i % 2 ? 1 : -1) }];
  }));
  const fly = (c, { ball, go, size, x, y, turn }, k = 1) => {
    leaves(c, ball, { x, y, k: (size * k) / ball.r, turn, go });
    const cover = s2(lin(0.45, 0.95, go));
    if (cover > 0) plaster(c, x, y, size * k * 1.02 * cover);
  };
  for (const place of places.values()) if (place.go > 0 && !place.there) fly(ctx, place);
  // the painting hangs in front of them and goes up like a shutter, its lower edge throws a shadow into the hall
  const up = 1260 * lin(0.03, 0.64, now) ** 2.2;
  if (up >= H + 60) return;
  form(ctx, box(-20, H - up, W + 40, 130), null, sh(0, H - up, 0, H - up + 130, '#120a1c', 0.8 * lin(0, 60, up)));
  const flight = {
    go: (who) => places.get(who.seed)?.go ?? 0,
    draw: (c, who, v) => { const place = places.get(who.seed); fly(c, { ...place, x: (place.x - v.x) / v.k, y: (place.y + up - v.y) / v.k }, 1 / v.k); },
  };
  ctx.drawImage(page(0, (c) => portrait(c, t, s, { flight })), 0, -up);
});
