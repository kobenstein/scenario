// The half painted room, rows 1.47 and 1.60. Two people whom you know paint a wall apricot, stripe by stripe, in the last sun. In the middle of a stripe the roller stops.
// Later, in the morning, fresh paint runs into the dry tray, and the roller starts again exactly at the old edge.
// Metres: the wall at Z 0, X right, the window in the right wall at X = SIDE. The camera may stand anywhere, so everything is painted live.
import {
  blob, circlePts, dress, flatLook, form, halo, kf, limb, lin, mix, mixHex, orb, personF, personS, personT, prng, q4, s2, scaled, sh, H, W, bk,
} from '../../../../bausatz/index.mjs';
import { hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { WHO } from './look.mjs';
import { fridgeTimes, holeAt, onTheFridge } from './s1b_fridge.mjs';
import { ALL, arm, between, block, box, camera, contact, grow, inside, lamp, motes, placed, still, way } from './s1b_parts.mjs';

export const SIDE = 2.7; // X of the right wall
const HIGH = 2.62;
export const PANES = { z0: 0.75, z1: 2.15, y0: 0.85, y1: 2.2 }; // the window in the right wall
export const APRICOT = { base: '#f0a878', lit: '#ffdcae', deep: '#a8624f', wet: '#ffc592' };
const COLD = { base: '#8a84a6', lit: '#cbbcd0', deep: '#4c4570' };
const STRIPE = 0.32;
const START = -3.1; // X where the first stripe begins
/** Left edge of stripe n */
const leftOf = (n) => START + n * STRIPE;
const LAST = 9; // the stripe that stays unfinished
const STOP = 1.34; // up to this height

const VIEWS = {
  room: { eye: [-1.15, 1.42, 5.3], at: [0.02, 1.27, 0], f: 1500, cy: 520 },
  window: { eye: [SIDE - 0.3, 1.54, 1.45], at: [SIDE + 1.6, 1.56, 1.42], f: 1330 },
};
export const roomViewAt = (u) => { // turns to the window and goes up to it
  const v = q4(u);
  const mid = { eye: [0.2, 1.5, 3.1], at: [1.9, 1.45, 0.6], f: 1400 };
  return v < 0.5 ? between(VIEWS.room, mid, v * 2) : between(mid, VIEWS.window, v * 2 - 1);
};

export const painting = (s) => {
  const from = s.w('you probably') - 0.6;
  const stop = s.w('until one day') + 0.42;
  return { start: s.a, end: s.b, from, stop, first: LAST - 4, down: stop + 0.55, tray: s.w('stopped') + 0.12, leave: s.w('stopped') + 0.32, nudge: [s.w('couple') + 0.1, s.w('children') - 0.05] };
};
/** How many stripes are done at t: 7.4 = the eighth is painted to 0.4 of its way */
const doneAt = (t, when) => {
  const goal = LAST + STOP / HIGH;
  return kf(t, [[when.from, when.first, (x) => x], [when.stop, goal, (x) => x]]);
};
/** Height of the roller in its stripe, share 0..1: quick up, a moment on top */
const climb = (share) => s2(lin(0.06, 0.86, share));

/** Everything of the room without people. done = painted stripes, evening 0 | 1, sun = strength of the light on the wall, wet 0..1 = how fresh the last stripe looks */
function shell(ctx, cam, { done, evening = 1, sun = 1, wet = 1, outside = null }) {
  const wall = (x0, x1, y0, y1, colour, ...steps) => cam.face(ctx, [[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]], colour, ...steps);
  const glow = evening ? '#ffb070' : '#fff0cc';
  form(ctx, ALL, evening ? '#4c4570' : '#b9a7b4');
  // ceiling
  cam.face(ctx, [[-5, HIGH, 0], [SIDE, HIGH, 0], [SIDE, HIGH, 7], [-5, HIGH, 7]], evening ? '#8d83a8' : '#d9cfd6', cam.sh([SIDE, HIGH, 1.4], [-1.4, HIGH, 1.2], glow, 0.55));
  // the wall: cold plaster, then the stripes
  wall(-5, SIDE, 0, HIGH, evening ? COLD.base : '#a9a2ba', cam.sh([-4.4, 1.2, 0], [-1.2, 1.4, 0], COLD.deep, evening ? 0.75 : 0.3), cam.sh([SIDE, 1.6, 0], [0.2, 1.3, 0], evening ? '#c7a3b4' : '#e2d9e2', 0.6));
  const whole = Math.floor(done);
  const lit = cam.sh([SIDE, 1.4, 0], [-1.6, 1.3, 0], evening ? APRICOT.lit : '#ffe6c2', 0.7);
  const dark = cam.sh([-4.6, 1, 0], [-1.6, 1.4, 0], APRICOT.deep, evening ? 0.75 : 0.35);
  if (whole > 0) wall(-5, leftOf(whole), 0.12, HIGH, APRICOT.base, dark, lit);
  for (let n = 1; n <= whole; n++) wall(leftOf(n) - 0.012, leftOf(n) + 0.012, 0.12, HIGH, n % 2 ? 'rgba(176,98,76,0.42)' : 'rgba(255,222,180,0.4)');
  const rest = climb(done - whole);
  if (rest > 0) {
    const top = mix(0.12, HIGH, rest);
    const [x0, x1] = [leftOf(whole), leftOf(whole + 1)];
    const edge = Array.from({ length: 9 }, (_, i) => [mix(x1, x0, i / 8), top + 0.018 * Math.sin(i * 2.7 + whole), 0]);
    cam.face(ctx, [[x0, 0.12, 0], [x1, 0.12, 0], ...edge], mixHex(APRICOT.base, APRICOT.wet, 0.6 * Math.round(wet * 8) / 8), dark, lit);
    for (const [dx, long] of [[0.05, 0.1], [0.14, 0.05], [0.24, 0.13]]) cam.face(ctx, [[x0 + dx, top - 0.02, 0], [x0 + dx + 0.012, top - 0.02, 0], [x0 + dx + 0.009, top - 0.02 - long, 0], [x0 + dx + 0.003, top - 0.02 - long, 0]], 'rgba(255,236,204,0.7)');
  }
  // the sun comes through the window and lies on the wall, the bars stand in it
  if (sun > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= sun;
    const patch = (a, b, c0, c1) => { const at = (u, v) => [mix(1.7, -2.3, u), mix(0.72, 2.06, v) - 0.36 * u, 0.001]; cam.face(ctx, [at(a, c0), at(b, c0), at(b, c1), at(a, c1)], evening ? 'rgba(255,150,80,0.34)' : 'rgba(255,226,170,0.34)', cam.sh([1.7, 1.4, 0], [-2.3, 1.1, 0], glow, 0.4)); };
    patch(0, 0.48, 0, 0.47); patch(0.52, 1, 0, 0.47); patch(0, 0.48, 0.53, 1); patch(0.52, 1, 0.53, 1);
    ctx.restore();
  }
  // skirting and boards
  cam.face(ctx, [[-5, 0, 0.02], [SIDE, 0, 0.02], [SIDE, 0.12, 0.02], [-5, 0.12, 0.02]], evening ? '#cdbccb' : '#f2ebe4', cam.sh([SIDE, 0.1, 0], [-0.6, 0.1, 0], glow, 0.6), cam.sh([-4, 0.1, 0], [-1, 0.1, 0], '#5c4f78', 0.7));
  cam.face(ctx, [[-5, 0, 0], [SIDE, 0, 0], [SIDE, 0, 7], [-5, 0, 7]], evening ? '#7a5358' : '#b48a74', cam.sh([SIDE, 0, 1], [-1.4, 0, 1.6], glow, 0.7), cam.sh([-3.6, 0, 3], [-0.8, 0, 2], '#3c2c4c', evening ? 0.8 : 0.3));
  for (let i = -22; i < 13; i++) cam.face(ctx, [[i * 0.22, 0, 0], [i * 0.22 + 0.01, 0, 0], [i * 0.22 + 0.01, 0, 7], [i * 0.22, 0, 7]], evening ? '#4a3248' : '#8a6458');
  // dust sheet along the wall
  const sheet = Array.from({ length: 26 }, (_, i) => [mix(-3.4, 1.9, i / 25), 0.006, 0.86 + 0.07 * Math.sin(i * 1.9) + 0.04 * Math.sin(i * 4.1)]);
  cam.face(ctx, [[-3.4, 0.006, 0.06], ...sheet, [1.9, 0.006, 0.06]], evening ? '#b7a6ba' : '#ece4da', cam.sh([1.9, 0, 0.5], [-0.6, 0, 0.5], evening ? '#ffcf9e' : '#fffaf0', 0.8), cam.sh([-3.4, 0, 0.5], [-1.4, 0, 0.5], '#5a4a74', 0.6));
  // the right wall with the window
  const { z0, z1, y0, y1 } = PANES;
  const right = (za, zb, ya, yb, colour, ...steps) => cam.face(ctx, [[SIDE, ya, za], [SIDE, ya, zb], [SIDE, yb, zb], [SIDE, yb, za]], colour, ...steps);
  const shade = evening ? '#5f567f' : '#a89fb4';
  right(0, z0, 0, HIGH, shade); right(z1, 7, 0, HIGH, shade, cam.sh([SIDE, 1.4, z1], [SIDE, 1.2, z1 + 1.4], glow, 0.35)); right(z0, z1, 0, y0, shade); right(z0, z1, y1, HIGH, shade);
  const hole = cam.outline([[SIDE, y0, z0], [SIDE, y0, z1], [SIDE, y1, z1], [SIDE, y1, z0]]);
  if (hole.length > 2) {
    if (outside) inside(ctx, hole, (c) => outside(c, hole)); else { form(ctx, hole, evening ? '#ffc27e' : '#fff4d4', cam.sh([SIDE, y0, 1.4], [SIDE, y1, 1.4], evening ? '#ff9a5c' : '#ffe2a8', 0.7)); }
    const bar = (za, zb, ya, yb) => block(cam, [SIDE - 0.05, SIDE + 0.03, ya, yb, za, zb], (n, p) => cam.face(ctx, p, n === 'left' ? '#d9c8d0' : '#f4dcc4'));
    bar(z0 - 0.07, z0, y0 - 0.07, y1 + 0.07); bar(z1, z1 + 0.07, y0 - 0.07, y1 + 0.07); bar(z0, z1, y0 - 0.07, y0); bar(z0, z1, y1, y1 + 0.07); bar((z0 + z1) / 2 - 0.025, (z0 + z1) / 2 + 0.025, y0, y1); bar(z0, z1, 1.5, 1.55);
  }
  // the hook in the ceiling is there already
  const [hx, hy, hk] = cam.put([0.72, HIGH, 0.75]).map((v, i) => (i === 2 ? v * 1.7 : v));
  if (cam.depth([0.72, HIGH, 0.75]) > 0.6) {
    form(ctx, limb([[hx, hy - 4], [hx, hy + 0.06 * hk], [hx + 0.03 * hk, hy + 0.1 * hk], [hx, hy + 0.13 * hk], [hx - 0.03 * hk, hy + 0.105 * hk]], [0.008 * hk, 0.008 * hk, 0.008 * hk, 0.008 * hk, 0.006 * hk], 30), '#e9c98a', sh(hx - 10, 0, hx + 2, 0, '#5c4a4c', 0.6));
    form(ctx, (c) => c.ellipse(hx, hy, 0.045 * hk, 0.014 * hk, 0, 0, 6.29), '#d8c4c4');
  }
}
/** The roller on the wall: middle of its drum at [X, Y], Z how far away from the wall. angle = where its handle points */
function roller(ctx, cam, X, Y, z, colour = APRICOT.wet) {
  const [x, y, k] = cam.put([X, Y, z]);
  const r = 0.035 * k;
  const w = STRIPE * 0.47 * k;
  form(ctx, limb([[x + w + 4, y], [x + w + 0.03 * k, y + 0.05 * k], [x + 0.05 * k, y + 0.13 * k], [x + 0.03 * k, y + 0.3 * k]], [0.006 * k, 0.007 * k, 0.007 * k, 0.01 * k], 30), '#c9c2cc', sh(x + w + 20, 0, x, 0, '#ffe9cc', 0.6));
  form(ctx, (c) => c.roundRect(x - w, y - r, 2 * w, 2 * r, r * 0.7), colour, sh(0, y - r * 1.2, 0, y + r * 0.3, '#ffe9c8', 0.8), sh(0, y + r * 1.4, 0, y + r * 0.2, APRICOT.deep, 0.7));
  return [x + 0.03 * k, y + 0.3 * k];
}
function tray(ctx, cam, X, Z, full = 1, dry = 0) {
  const c = (pts, colour, ...steps) => cam.face(ctx, pts, colour, ...steps);
  c([[X - 0.26, 0.002, Z - 0.16], [X + 0.18, 0.002, Z - 0.16], [X + 0.18, 0.002, Z + 0.22], [X - 0.36, 0.002, Z + 0.22]], 'rgba(40,24,50,0.5)');
  block(cam, [X - 0.2, X + 0.2, 0.01, 0.09, Z - 0.14, Z + 0.2], (n, p) => c(p, n === 'top' ? '#e4dce6' : '#a99fb8', cam.sh([X + 0.22, 0.05, Z], [X - 0.1, 0.05, Z], '#fff0dc', 0.6)));
  c([[X - 0.17, 0.092, Z - 0.11], [X + 0.17, 0.092, Z - 0.11], [X + 0.17, 0.092, Z + 0.17], [X - 0.17, 0.092, Z + 0.17]], '#7c7090');
  if (full > 0) c([[X - 0.17, 0.093, Z + 0.17 - 0.24 * full], [X + 0.17, 0.093, Z + 0.17 - 0.24 * full], [X + 0.17, 0.093, Z + 0.17], [X - 0.17, 0.093, Z + 0.17]], dry ? '#c98c70' : APRICOT.wet, cam.sh([X + 0.2, 0.09, Z], [X, 0.09, Z], '#ffecc8', dry ? 0.2 : 0.8));
}
const BLACK = flatLook('#3d2f5c');

/** One of the two, from behind, with arms that do something. hands = [[x, y] left, [x, y] right] in units of the body */
function painter(ctx, cam, X, Z, high, who, { t, lean = 0, hands, nod = 0, turn = 0, before = null, bob = 0 }) {
  const [x, y, k] = cam.put([X, 0, Z]);
  const h = high * k;
  contact(ctx, x, y + 2, 0.42 * k, '#2e1c36', 0.6);
  scaled(ctx, x, y, h / 1000, (c) => {
    c.rotate(lean);
    c.translate(0, bob);
    before?.(c);
    for (const [i, [px, py]] of hands.entries()) if (px !== null && py < -700) arm(c, who.look, [i ? 98 : -98, -768], [px, py], { bend: i ? 1 : -1, rim: 1, lit: 0.8 });
    personF(c, 0, 0, 1000, { ...who, back: 1, arms: 'none', t, l: 0.15, r: 1, shade: 0.7, nod, turn });
    for (const [i, [px, py]] of hands.entries()) if (py >= -700) arm(c, who.look, [i ? 98 : -98, -768], [px, py], { bend: i ? -1 : 1, rim: 1, lit: 0.8 });
  });
  return { x, y, k, h };
}
/** The long shadow of somebody on the wall, to the left */
function onWall(ctx, cam, X, high, strength, draw) {
  if (strength <= 0) return;
  const [x, y, k] = cam.put([X, 0.06, 0.02]);
  // painted in one colour on a sheet of its own first, so that arms and coat do not shine through one another
  const sheet = still(3, (c) => { c.transform(1, 0, 0.12, 1, x, y); c.scale((high * k) / 1000, (high * k) / 1000); draw(c); });
  ctx.save(); ctx.globalAlpha *= 0.4 * strength; ctx.drawImage(sheet, 0, 0); ctx.restore();
}
const LADDER = (ctx, cam) => {
  const [a, b] = [-2.62, 2.1];
  const post = (x0, x1, z0, z1) => { const [p, q] = [cam.put([x0, 0, z0]), cam.put([x1, 2.5, z1])]; form(ctx, limb([[p[0], p[1]], [q[0], q[1]]], [0.026 * p[2], 0.022 * q[2]], 8), '#7c5a5c', sh(p[0] + 26, 0, p[0] - 10, 0, '#ffc592', 0.75)); };
  for (let i = 0; i < 7; i++) { const u = (i + 0.7) / 7.4; const [p, q] = [cam.put([mix(a, a + 0.14, u), 2.5 * u, b]), cam.put([mix(a + 0.52, a + 0.42, u), 2.5 * u, b])]; form(ctx, limb([[p[0], p[1]], [q[0], q[1]]], [0.02 * p[2], 0.02 * q[2]], 6), '#96706a', sh(0, p[1] - 16, 0, p[1] + 6, '#ffd2a0', 0.7)); }
  post(a, a + 0.14, b, b); post(a + 0.52, a + 0.42, b, b);
};

export function thePainters(ctx, t, when, { view = null, outside = null, people = 1, shadows = 1 } = {}) {
  const drift = lin(when.start, when.end, t);
  const cam = camera(view ?? between(VIEWS.room, { ...VIEWS.room, eye: [-0.95, 1.42, 5.1] }, drift));
  const done = doneAt(t, when);
  const n = Math.floor(done);
  const dusk = s2(lin(when.stop, when.end + 0.5, t));
  shell(ctx, cam, { done, evening: 1, sun: mix(0.95, 0.5, dusk), wet: 1 - s2(lin(when.tray, when.end, t)), outside });
  const share = climb(done - n);
  const rests = s2(lin(when.down, when.tray, t));
  const X = leftOf(n) + STRIPE / 2 - (1 - s2(lin(0, 0.12, done - n))) * STRIPE * (n > when.first ? 1 : 0);
  const Y = mix(0.2, HIGH - 0.06, share);
  // the drum waits on the wall, then the hand takes it down
  const drum = [mix(X, X + 0.42, rests), mix(Y, 0.16, rests), mix(0.05, 0.92, rests)];
  const tired = s2(lin(when.stop, when.down + 0.2, t));
  const go = lin(when.leave, when.leave + 1.7, t);
  const trayAt = [leftOf(LAST) + 0.62, 1.0];
  tray(ctx, cam, trayAt[0], trayAt[1], 1);
  if (people && go < 1) {
    const nudge = (at) => { const u = lin(at, at + 0.5, t); return Math.sin(Math.PI * s2(u)) * (u > 0 && u < 1 ? 1 : 0); };
    const [a, b] = when.nudge.map(nudge);
    const hum = Math.sin(t * 2.6);
    const ax = X + 0.34;
    const A = { X: ax + 0.05 * b, high: 1.76, who: WHO.painter };
    const B = { X: leftOf(LAST) + 1.32 - 0.1 * a, high: 1.64, who: WHO.painterB };
    const [wx, wy, wk] = cam.put([drum[0], drum[1], drum[2]]);
    const grip = [wx + 0.03 * wk, wy + 0.27 * wk];
    if (go <= 0) {
      onWall(ctx, cam, A.X - 0.75, A.high * 1.02, shadows * (1 - rests), (c) => { arm(c, BLACK, [-98, -768], [-230, -900 - 200 * share * (1 - tired)], {}); personF(c, 0, 0, 1000, { ...A.who, look: BLACK, back: 1, arms: 'none', l: 0, r: 0, shade: 0 }); });
      // the second one paints the corner with a brush and turns the head to the first
      const stroke = Math.sin(t * 5.2) * (1 - tired);
      const bp = cam.put([B.X + 0.36, 1.62 + 0.17 * stroke * (1 - tired) - 0.6 * tired, 0.05]);
      const patch = lin(when.from, when.stop, t);
      for (let i = 0; i < 9; i++) { const grown = lin(i / 9, (i + 1) / 9, patch); if (grown > 0) cam.face(ctx, [[B.X + 0.42 + i * 0.045, 1.4 - 0.05 * Math.sin(i * 2), 0.002], [B.X + 0.48 + i * 0.045, 1.4 + 0.02 * Math.sin(i * 3), 0.002], [B.X + 0.48 + i * 0.045, 1.4 + 0.46 * grown, 0.002], [B.X + 0.42 + i * 0.045, 1.4 + 0.42 * grown, 0.002]], APRICOT.base, cam.sh([SIDE, 1.5, 0], [0.2, 1.4, 0], APRICOT.lit, 0.8)); }
      const local = (P, [sx, sy]) => { const [px, py, pk] = cam.put([P.X, 0, 0.62]); const s = (P.high * pk) / 1000; return [(sx - px) / s, (sy - py) / s]; };
      const right = local(B, [bp[0] - 6, bp[1] + 26]);
      if (tired < 1 || t < when.leave) form(ctx, limb([[bp[0] - 4, bp[1] + 24], [bp[0] + 10, bp[1] - 14]], [6, 5], 6), '#8d6a5c', sh(bp[0] + 12, 0, bp[0], 0, '#ffd2a0', 0.7));
      painter(ctx, cam, B.X, 0.62, B.high, B.who, { t, lean: -0.055 * a + 0.03 * b, turn: -0.7 * Math.max(a, b, 0.8 * tired), nod: -0.7 * tired, hands: [[-150 + 16 * hum, -404], right], bob: 3 * hum * (1 - tired) });
      const left = local(A, grip);
      if (rests < 1) roller(ctx, cam, drum[0], drum[1], drum[2]);
      painter(ctx, cam, A.X, 0.62, A.high, A.who, { t, lean: 0.05 * b - 0.028 * a, turn: 0.7 * Math.max(a, b), nod: mix(0.5 * share, -0.9, tired), hands: [rests > 0.92 ? [-140, -420] : left, [150 - 12 * hum, -410]], bob: -3 * hum * (1 - tired) });
    } else {
      // they turn and go, out to the left
      for (const [P, late, speed] of [[B, 0.16, 2.9], [A, 0, 3.0]]) {
        const w = Math.max(0, t - when.leave - late);
        const turned = s2(lin(0, 0.34, w));
        const walked = Math.max(0, w - 0.2) ** 1.25 * speed;
        const [x, y, k] = cam.put([P.X - walked, 0, 0.62 + 0.7 * lin(0, 1.4, w)]);
        const h = P.high * k;
        if (x < -300) continue;
        contact(ctx, x, y + 2, 0.42 * k, '#2e1c36', 0.6);
        if (turned < 1) personT(ctx, x, y, h, { ...P.who, u: 1 - turned, side: -1, back: 1, t, l: 0.2, r: 0.9, nod: -0.7 });
        else personS(ctx, x, y, h, { ...P.who, flip: true, ph: walked / (0.6 * P.high), amp: Math.min(1, w * 2.4 - 0.6), t, l: 0.9, r: 0.1, nod: -0.7, arms: 'down', shade: 0.7 });
      }
    }
  }
  if (rests >= 1 || !people || go >= 1) { const [x, y, k] = cam.put([trayAt[0], 0.12, trayAt[1]]); roller(ctx, cam, trayAt[0], 0.13, trayAt[1], APRICOT.base); void [x, y, k]; } else if (rests > 0) roller(ctx, cam, mix(drum[0], trayAt[0], rests), mix(drum[1], 0.13, rests), mix(drum[2], trayAt[1], rests));
  if (!view) {
    motes(ctx, t, { seed: 47, count: 34, from: [500, 120, 1300, 700], fly: [-36, 22], life: 7, colour: '#ffdcae', a: 0.75 });
    LADDER(ctx, cam);
    // buckets close to the lens
    const [bx, by, k] = cam.put([1.12, 0, 2.9]);
    contact(ctx, bx - 0.12 * k, by, 0.34 * k, '#2e1c36', 0.8);
    form(ctx, [[bx - 0.17 * k, by - 0.34 * k], [bx + 0.17 * k, by - 0.34 * k], [bx + 0.14 * k, by + 0.02 * k], [bx - 0.14 * k, by + 0.02 * k]], '#b7adc4', sh(bx + 0.18 * k, 0, bx, 0, '#ffe2bc', 0.85), sh(bx - 0.18 * k, 0, bx - 0.02 * k, 0, '#4a3c62', 0.8));
    form(ctx, (c) => c.ellipse(bx, by - 0.34 * k, 0.17 * k, 0.045 * k, 0, 0, 6.29), '#e8dfea'); form(ctx, (c) => c.ellipse(bx, by - 0.335 * k, 0.15 * k, 0.036 * k, 0, 0, 6.29), APRICOT.base, sh(bx + 0.16 * k, 0, bx - 0.05 * k, 0, '#ffe9c4', 0.8));
    for (const [dx, long] of [[-0.09, 0.14], [0.02, 0.22], [0.08, 0.1]]) form(ctx, limb([[bx + dx * k, by - 0.31 * k], [bx + dx * k, by - (0.31 - long) * k]], [0.018 * k, 0.012 * k], 8), APRICOT.wet);
  }
  lamp(ctx, 1500, 420, { a: mix(0.3, 0.62, dusk), tone: '#4a3a78', near: 300, far: 1700 });
}
/** 1.46 ⇒ 1.47: the jet of water becomes wet paint, and stripe by stripe it paints the other room over the picture */
export const jetToPaint = way(0.6, 1.25, (ctx, u, { t, s, next }) => {
  const old = fridgeTimes(s);
  const when = painting(next);
  const [hx, hy, hr] = holeAt(t, old);
  const near = s2(lin(0, 0.5, u));
  const k = grow(1, 2.3, near);
  const jx = hx + 0.1 * hr;
  placed(ctx, (c) => onTheFridge(c, t, old, { jet: 1 }), k, [jx, hy + hr * 2.2], [mix(jx, W / 2, near), mix(hy + hr * 2.2, H / 2, near)]);
  // the new room, close to its painted wall, then we go back
  const back = q4(lin(0.42, 1, u));
  const room = still(1, (c) => thePainters(c, t, when, { shadows: lin(0.7, 0.98, u) }));
  const z = grow(2.6, 1, back);
  const spot = [430, 430];
  const draw = (c) => placed(c, (q) => q.drawImage(room, 0, 0), z, spot, [mix(W / 2, spot[0], back), mix(H / 2, spot[1], back)]);
  const wide = 330;
  // the first stripe grows out of the jet, the others are rolled up and down to its left and right
  const first = grow(26 * k, wide, s2(lin(0.04, 0.3, u)));
  const list = [[W / 2 - first / 2, first, s2(lin(0.0, 0.2, u)), 1]];
  for (let i = 1; i <= 3; i++) { list.push([W / 2 - wide / 2 - i * wide, wide + 2, s2(lin(0.2 + 0.09 * i, 0.4 + 0.09 * i, u)), -1]); list.push([W / 2 + wide / 2 + (i - 1) * wide, wide + 2, s2(lin(0.16 + 0.09 * i, 0.36 + 0.09 * i, u)), 1]); }
  if (u > 0.68) { draw(ctx); return; }
  for (const [x, w, grown, dir] of list) {
    if (grown <= 0) continue;
    const top = dir > 0 ? 0 : H * (1 - grown);
    inside(ctx, box(x, top - 4, w, H * grown + 8), draw);
    // wet edge and, at its end, the roller
    form(ctx, box(x + 4, top, 9, H * grown), 'rgba(255,240,214,0.5)');
    if (grown < 1 && w >= wide - 8) { const y = dir > 0 ? H * grown : top; form(ctx, (c) => c.roundRect(x - 6, y - 40, w + 12, 80, 32), APRICOT.wet, sh(0, y - 50, 0, y, '#fff2dc', 0.85), sh(0, y + 50, 0, y + 6, APRICOT.deep, 0.75)); }
  }
});

// ── 1.60, the morning: close to the old edge ──
export const againTimes = (s) => ({ start: s.a, end: s.b, pour: s.a - 0.1, load: s.w('can talk') - 0.2, set: s.w('about it') - 0.05, again: s.w('again') });
const CLOSE = { eye: [0.55, 0.86, 2.75], at: [0.22, 1.02, 0], f: 1240, cy: 480 };
export function paintAgain(ctx, t, when, { up = null } = {}) {
  const u = lin(when.start, when.end, t);
  const cam = camera({ ...CLOSE, eye: [CLOSE.eye[0] - 0.08 * u, CLOSE.eye[1] + 0.03 * u, CLOSE.eye[2] - 0.12 * u] });
  const share = up ?? s2(lin(when.set, when.end + 0.7, t));
  shell(ctx, cam, { done: LAST, evening: 0, sun: 0.9 });
  const [x0, x1] = [leftOf(LAST), leftOf(LAST + 1)];
  const lit = cam.sh([SIDE, 1.4, 0], [-1.6, 1.3, 0], '#ffe6c2', 0.6);
  // the old half stripe, dry and a little darker, with its hard edge
  const edge = Array.from({ length: 11 }, (_, i) => [mix(x1, x0, i / 10), STOP + 0.02 * Math.sin(i * 2.7 + 9), 0.001]);
  cam.face(ctx, [[x0, 0.12, 0.001], [x1, 0.12, 0.001], ...edge], '#dc9872', lit);
  for (let i = 0; i < 10; i++) cam.face(ctx, [edge[i], edge[i + 1], [edge[i + 1][0], edge[i + 1][1] - 0.014, 0.002], [edge[i][0], edge[i][1] - 0.014, 0.002]], '#a8624f');
  const load = lin(when.load, when.set, t);
  const top = STOP + (HIGH - STOP) * share * 0.86;
  if (share > 0) {
    cam.face(ctx, [[x0 - 0.01, STOP - 0.05, 0.003], [x1 + 0.01, STOP - 0.05, 0.003], [x1 + 0.01, top, 0.003], [x0 - 0.01, top, 0.003]], '#ffbd8a', cam.sh([x1 + 0.3, top, 0], [x0, top - 0.5, 0], '#fff0d2', 0.85));
    for (const dx of [0.03, 0.12, 0.2, 0.28]) cam.face(ctx, [[x0 + dx, STOP - 0.03, 0.004], [x0 + dx + 0.008, STOP - 0.03, 0.004], [x0 + dx + 0.008, top, 0.004], [x0 + dx, top, 0.004]], 'rgba(255,248,228,0.6)');
  }
  // the tray with its dry crust fills up from the bucket
  const [TX, TZ] = [0.98, 0.95];
  const pour = s2(lin(when.pour, when.load + 0.1, t));
  const big = (pts, colour, ...steps) => cam.face(ctx, pts, colour, ...steps);
  big([[TX - 0.42, 0.002, TZ - 0.2], [TX + 0.36, 0.002, TZ - 0.2], [TX + 0.5, 0.002, TZ + 0.34], [TX - 0.3, 0.002, TZ + 0.34]], 'rgba(70,44,60,0.45)');
  block(cam, [TX - 0.36, TX + 0.36, 0.01, 0.13, TZ - 0.24, TZ + 0.3], (n, p) => big(p, n === 'top' ? '#f1ebe6' : '#b9adb8', cam.sh([TX + 0.4, 0.06, TZ], [TX - 0.1, 0.05, TZ], '#ffffff', 0.7)));
  big([[TX - 0.32, 0.131, TZ - 0.2], [TX + 0.32, 0.131, TZ - 0.2], [TX + 0.32, 0.131, TZ + 0.26], [TX - 0.32, 0.131, TZ + 0.26]], '#c08a72', cam.sh([TX + 0.34, 0.13, TZ], [TX - 0.1, 0.13, TZ], '#e6b494', 0.6));
  for (const [a, b, c0, d] of [[-0.2, -0.1, 0.02, 0], [0.04, -0.14, -0.08, 0.06], [0.1, 0.1, 0.2, 0.02]]) big([[TX + a, 0.132, TZ + b], [TX + a + 0.012, 0.132, TZ + b], [TX + c0, 0.132, TZ + d + 0.1], [TX + c0 - 0.012, 0.132, TZ + d + 0.1]], '#7f5148');
  if (pour > 0) {
    const pool = Array.from({ length: 30 }, (_, i) => { const a = (i / 30) * 6.283; const r = pour * (1 + 0.1 * Math.sin(a * 3 + t * 2)); return [TX + Math.max(-0.315, Math.min(0.315, 0.1 + 0.5 * r * Math.cos(a))), 0.134, TZ + Math.max(-0.195, Math.min(0.255, 0.03 + 0.34 * r * Math.sin(a)))]; });
    big(pool, APRICOT.wet, cam.sh([TX + 0.36, 0.13, TZ - 0.1], [TX - 0.12, 0.13, TZ + 0.1], '#fff3d8', 0.9));
    const thin = 1 - s2(lin(when.load - 0.3, when.load + 0.15, t));
    if (thin > 0) {
      const [px, py, k] = cam.put([TX + 0.1, 0.14, TZ + 0.03]);
      const [bx, by] = [px + 0.32 * k, py - 0.72 * k];
      form(ctx, limb([[bx - 0.12 * k, by + 0.05 * k], [px + 0.04 * k, by + 0.26 * k], [px, py]], [0.05 * k * thin, 0.036 * k * thin, 0.042 * k * thin], 40), APRICOT.wet, sh(px + 0.12 * k, 0, px, 0, '#fff3d8', 0.9), sh(px - 0.06 * k, 0, px, 0, '#d08a62', 0.6));
      form(ctx, (c) => c.ellipse(px, py, 0.09 * k * thin, 0.03 * k * thin, 0, 0, 6.29), '#ffe2bc');
      ctx.save(); ctx.translate(bx, by); ctx.rotate(-1.02 + 0.5 * (1 - thin));
      form(ctx, [[-0.2 * k, -0.02 * k], [0.16 * k, -0.02 * k], [0.13 * k, 0.42 * k], [-0.16 * k, 0.42 * k]], '#c9c0cc', sh(0.2 * k, 0, 0, 0, '#ffffff', 0.8), sh(-0.2 * k, 0, -0.02 * k, 0, '#7a6c86', 0.7));
      form(ctx, (c) => c.ellipse(-0.02 * k, -0.02 * k, 0.18 * k, 0.05 * k, 0, 0, 6.29), APRICOT.base, sh(0.1 * k, 0, -0.1 * k, 0, '#ffe2bc', 0.8));
      ctx.restore();
    }
  }
  // roller and hand: out of the tray to the wall, exactly on the old edge, then up
  if (load > 0) {
    const go2 = s2(load);
    const from = cam.put([TX + 0.1, 0.2, TZ]);
    const to = cam.put([(x0 + x1) / 2, STOP - 0.03, 0.05]);
    const [x, y, k] = share > 0 ? cam.put([(x0 + x1) / 2, top - 0.01, 0.05]) : [mix(from[0], to[0], go2), mix(from[1], to[1], go2) - 60 * Math.sin(Math.PI * go2), mix(from[2] * 0.8, to[2], go2)];
    const w = STRIPE * 0.53 * k;
    const r = 0.062 * k;
    // shadow on the wall to the left and below
    form(ctx, (c) => c.roundRect(x - w - 0.05 * k, y - r + 0.05 * k, 2 * w, 2 * r, r * 0.7), 'rgba(96,56,62,0.42)');
    const grip = [x + 0.12 * k, y + 0.42 * k];
    const wire = limb([[x + w + 6, y], [x + w + 0.07 * k, y + 0.04 * k], [x + w + 0.03 * k, y + 0.16 * k], [x + 0.12 * k, y + 0.2 * k], [x + 0.12 * k, y + 0.34 * k]], [0.011 * k, 0.012 * k, 0.012 * k, 0.012 * k, 0.012 * k], 50);
    form(ctx, wire, '#d9d6de', sh(x + w + 40, 0, x, 0, '#ffffff', 0.7));
    form(ctx, (c) => c.roundRect(x - w, y - r, 2 * w, 2 * r, r * 0.7), '#ffbd8a', sh(0, y - r * 1.1, 0, y + r * 0.2, '#fff3dc', 0.9), sh(0, y + r * 1.3, 0, y + r * 0.1, APRICOT.deep, 0.75));
    const spin = (top * 9) % 1;
    for (let i = 0; i < 3; i++) { const v = (i / 3 + spin / 3) * 2 - 1; form(ctx, limb([[x - w + 14, y + v * r * 0.9], [x + w - 14, y + v * r * 0.9]], [1.6, 1.6], 4), 'rgba(196,112,82,0.55)'); }
    const size = 0.52 * k;
    const options = { side: 'right', pose: POSE.grip, yaw: 172, pitch: 0.6, roll: -84, look: WHO.painter.look, t, l: 0.9, r: 0.2, top: 0.6, shade: 0.75 };
    const h0 = handAt(0, 0, size, options);
    const [hx, hy] = [grip[0] - h0.grip.x, grip[1] - h0.grip.y];
    const o2 = { ...options, elbow: [hx + 1.5 * k, hy + 0.9 * k] };
    hand(ctx, hx, hy, size, { ...o2, only: 'behind' });
    form(ctx, limb([[grip[0], grip[1] - 0.12 * k], [grip[0], grip[1] + 0.2 * k]], [0.034 * k, 0.04 * k], 10), '#6a4a78', sh(grip[0] - 40, 0, grip[0], 0, '#dcb8ea', 0.8));
    hand(ctx, hx, hy, size, { ...o2, only: 'before' });
  }
  motes(ctx, t, { seed: 60, count: 26, from: [100, 60, 1500, 700], fly: [30, 20], life: 7, colour: '#fff6dc', a: 0.8 });
  lamp(ctx, 760, 380, { a: 0.24, tone: '#8a6a94', near: 500, far: 1500 });
}
