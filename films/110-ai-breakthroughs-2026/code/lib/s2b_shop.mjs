// Row 2.38: an electronics shop in China at night. Twenty of them dance behind the glass on the same beat, the price above the window turns over, and you press your nose flat.
// Metres. The front of the shop is the plane Z = 0, its window is the lamp: everything on the wet pavement throws its shadow towards us.
import {
  blob, flatLook, form, H, halo, limb, lin, mix, osc, personS, q4, s2, sh, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { WHO } from './look.mjs';
import { jointedArm } from './s2b_arms.mjs';
import { box, camera, gloom, heard, inside, onWallQuad, page, put, shadowOn, veil, way } from './s2b_parts.mjs';
import { danceAt, dancer } from './s2b_dancer.mjs';
import { doorInTheHall, hallway } from './s2b_robot.mjs';

const times = (s) => { const w = heard(s, '2.38'); return { start: s.r('2.38') - 0.4, sale: w('sale'), china: w('China'), under: w('under'), dollars: w('dollars'), e: s.r('2.39') }; };
const viewAt = (t, m) => { const u = lin(m.start, m.e + 0.6, t); return camera({ eye: [mix(3.3, 2.6, u), 1.34, mix(3.55, 3.0, u)], at: [-1.02, 1.86, -0.4], f: 1240, cx: 930, cy: 590 }); };
const GLASS = { x0: -6.2, x1: 1.5, y0: 0.42, y1: 2.55 };
const SIGN = { x0: -5.5, x1: 0.35, y0: 2.74, y1: 3.78 };
const PINK = '#ff8fd0';

const quadOf = (cam, { x0, x1, y0, y1 }, z = 0.12) => [[x0, y1, z], [x1, y1, z], [x1, y0, z], [x0, y0, z]].map((p) => cam.put(p).slice(0, 2));
/** quad = the four corners it hangs on, on its way to Phoenix they move */
function sign(ctx, quad, t, m, on) {
  const flip = s2(lin(m.under - 0.2, m.under + 0.26, t));
  const [wide, high] = [1500, 300];
  const face = page(1, (c) => {
    form(c, box(0, 0, wide, high), '#150f33', sh(0, 0, 0, high, '#4a2f78', 0.6));
    const squash = Math.max(0.02, Math.abs(Math.cos(Math.PI * flip)));
    const old = flip < 0.5;
    c.save();
    c.translate(0, high / 2);
    c.scale(1, squash);
    c.translate(0, -high / 2);
    form(c, (q) => q.roundRect(26, 26, wide - 52, high - 52, 30), old ? '#231650' : '#0d2f49', sh(0, 0, 0, high, old ? '#8a4fb0' : '#2f8fb0', 0.55));
    const text = old ? '¥9,998' : 'UNDER $1,500';
    if (on > 0) {
      halo(c, wide / 2, high / 2, 760, old ? PINK : '#59dcff', 0.42 * on, { flat: 0.3, grain: 0.12 });
      type(c, text, wide / 2, 232, { size: old ? 248 : 226, align: 'center', color: old ? '#ffdff2' : '#e4fbff', a: on, sp: 8 });
    }
    c.restore();
  });
  onWallQuad(ctx, face, quad, { crop: [0, 0, wide, high], step: 6, nv: 2 });
}
/** The narrow sign that stands out from the wall far down the street: C H I N A, one letter under the other */
function china(ctx, cam, t, m) {
  const on = lin(m.china - 0.1, m.china + 0.1, t);
  const [x, z0, z1, y0, y1] = [-6.7, 0.15, 1.28, 0.95, 5.2];
  cam.face(ctx, [[x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0]], '#1a1140', cam.sh([x, y1, z0], [x, y0, z1], '#5a3a8c', 0.5));
  const [cx, , k] = cam.put([x, 3, (z0 + z1) / 2]);
  if (on > 0.02) halo(ctx, cx, cam.put([x, 3, 0.6])[1], 2.6 * k, '#ffb35c', 0.5 * on, { grain: 0.25 });
  ['C', 'H', 'I', 'N', 'A'].forEach((letter, i) => { // dark letters first, their light comes over them
    const [, y] = cam.put([x, y1 - 0.72 - i * 0.79, 0.6]);
    for (const [color, a] of [['#4a3a70', 0.5], ['#ffe9c4', on]]) if (a > 0) type(ctx, letter, cx, y, { size: 0.86 * k, align: 'center', color, a });
  });
}
const lantern = (ctx, x, y, r, t, i) => put(ctx, x, y, 1, (c) => {
  halo(c, 0, r, r * 3.4, '#ff9f4a', 0.4, { grain: 0.2 });
  form(c, limb([[0, -r * 1.6], [0, 0]], [2, 2], 4), '#150f2c');
  form(c, (q) => blob(q, [[-r * 0.5, 0], [0, -r * 0.1], [r * 0.5, 0], [r * 1.05, r], [r * 0.5, r * 2], [0, r * 2.08], [-r * 0.5, r * 2], [-r * 1.05, r]]), '#e08a3c', sh(0, r * 0.2, 0, r * 1.5, '#ffe6b0', 0.8), sh(0, r * 2.2, 0, r, '#8f4718', 0.7));
  for (const v of [-0.5, 0, 0.5]) form(c, limb([[v * r * 0.9, r * 0.06], [v * r * 2, r], [v * r * 0.9, r * 1.95]], [1.6, 1.6, 1.6], 14), 'rgba(120,52,24,0.6)');
  form(c, box(-r * 0.42, -r * 0.2, r * 0.84, r * 0.2), '#3a1f2c');
  form(c, limb([[0, r * 2.1], [0, r * 2.9]], [4, 1.5], 8), '#c8743a');
}, 0.05 * osc(t, 1, i * 1.3, 1.4));

/** on 0..1 = the lights of the sign, opens 0..1 = the whole street has come out of the dark */
export function shop(ctx, t, s, { on = 1, opens = 1, board = true } = {}) {
  const m = times(s);
  const cam = viewAt(t, m);
  const { face } = cam;
  form(ctx, box(-80, -80, W + 160, H + 160), '#120d2c', sh(0, 0, 0, 700, '#33246a', 0.7));
  // the wet pavement, the light of the window lies on it
  const edge = cam.put([-6, 0, 0])[1];
  form(ctx, box(-80, edge - 30, W + 160, H), '#241a4c', sh(700, edge, 900, H, '#e08fc8', 0.7), sh(0, H + 60, 0, edge + 120, '#0d0a26', 0.7));
  for (let i = 0; i < 9; i++) { const z = 0.45 + i * 0.42; face(ctx, [[-9, 0.001, z], [3.4, 0.001, z], [3.4, 0.001, z + 0.02], [-9, 0.001, z + 0.02]], 'rgba(18,10,46,0.55)'); }
  for (let x = -8; x < 3; x += 0.62) face(ctx, [[x, 0.001, 0], [x + 0.02, 0.001, 0], [x + 0.02, 0.001, 4], [x, 0.001, 4]], 'rgba(18,10,46,0.4)');
  // the front of the house
  face(ctx, [[-9, 0, 0], [3.4, 0, 0], [3.4, 6, 0], [-9, 6, 0]], '#2a1d58', cam.sh([-2, 2.6, 0], [-2, 5, 0], '#b06ac8', 0.75), cam.sh([-9, 2, 0], [-6, 2, 0], '#100a28', 0.8));
  // the room behind the glass: three steps like in a theatre, light from below
  const glass = [[GLASS.x0, GLASS.y0, 0], [GLASS.x1, GLASS.y0, 0], [GLASS.x1, GLASS.y1, 0], [GLASS.x0, GLASS.y1, 0]];
  inside(ctx, cam.outline(glass), (c) => {
    face(c, [[-8, 0, -4.2], [2.6, 0, -4.2], [2.6, 3.2, -4.2], [-8, 3.2, -4.2]], '#b2569e', cam.sh([-2.6, 0.9, -4.2], [-2.6, 3.4, -4.2], '#ffd9ec', 1));
    for (let j = 3; j >= 0; j--) {
      const [y, z] = [0.36 + j * 0.3, -0.35 - j * 0.86];
      face(c, [[-8, y, z], [2.6, y, z], [2.6, y, z - 0.88], [-8, y, z - 0.88]], '#d58ac4', cam.sh([-6, y, z], [1, y, z], '#ffe9f4', 0.6));
      face(c, [[-8, y - 0.32, z], [2.6, y - 0.32, z], [2.6, y, z], [-8, y, z]], '#6d3a86', cam.sh([0, y, z], [0, y - 0.3, z], '#ffc4e6', 0.6));
      face(c, [[-8, y - 0.03, z + 0.01], [2.6, y - 0.03, z + 0.01], [2.6, y, z + 0.01], [-8, y, z + 0.01]], '#9fefff');
    }
    const pose = danceAt(t, m.start - 1);
    const [w, h] = [760, 900];
    const one = page(2, (q) => { q.translate(w / 2, h - 60); dancer(q, 0, 0, 720, { pose, l: 0.8, r: 0.5 }); });
    for (let j = 3; j >= 0; j--) {
      for (let i = 0; i < 5; i++) {
        const at = [-5.35 + i * 1.42 + (j % 2) * 0.5, 0.36 + j * 0.3, -0.62 - j * 0.86];
        const [x, y, k] = cam.put(at);
        const size = (0.88 * k) / 720;
        form(c, (q) => q.ellipse(x, y, 0.26 * k, 0.05 * k, 0, 0, 6.29), 'rgba(60,24,90,0.5)');
        c.drawImage(one, 0, 0, w, h, x - (w / 2) * size, y - (h - 60) * size, w * size, h * size);
      }
    }
    // the glass itself catches a slanting strip of the street
    for (const [x, wide] of [[-4.9, 0.7], [-1.6, 0.5], [-0.9, 0.16]]) face(c, [[x, GLASS.y0, 0], [x + wide, GLASS.y0, 0], [x + wide + 1, GLASS.y1, 0], [x + 1, GLASS.y1, 0]], 'rgba(214,240,255,0.13)');
  });
  const bar = (x0, x1, y0, y1) => face(ctx, [[x0, y0, 0.05], [x1, y0, 0.05], [x1, y1, 0.05], [x0, y1, 0.05]], '#1a1140', cam.sh([x0, y0, 0], [x1, y1, 0], '#8a5cc0', 0.4));
  for (const x of [GLASS.x0 - 0.1, -3.7, -1.15, GLASS.x1]) bar(x, x + 0.09, 0, GLASS.y1);
  bar(GLASS.x0 - 0.1, GLASS.x1 + 0.09, GLASS.y1, GLASS.y1 + 0.12);
  bar(GLASS.x0 - 0.1, GLASS.x1 + 0.09, 0, GLASS.y0);
  china(ctx, cam, t, m);
  if (board) sign(ctx, quadOf(cam, SIGN), t, m, on);
  // the price lies on the wet stones once more, upside down and torn by the water
  const under = lin(m.under - 0.05, m.under + 0.2, t);
  const [rx, ry, rk] = cam.put([-1.7, 0, 1.9]);
  halo(ctx, rx, ry, 2.6 * rk, under > 0.5 ? '#59dcff' : PINK, 0.3 * on * (0.75 + 0.25 * Math.abs(1 - 2 * under)), { flat: 0.34, grain: 0.35 });
  for (let i = 0; i < 9; i++) { const [sx, sy, sk] = cam.put([-5.2 + i * 0.72, 0, 1.1 + ((i * 7) % 5) * 0.34]); form(ctx, (q) => q.ellipse(sx + 6 * osc(t, 1, i, 2), sy, 0.22 * sk, 0.02 * sk, 0, 0, 6.29), under > 0.5 ? 'rgba(168,240,255,0.34)' : 'rgba(255,190,226,0.36)'); }
  // lanterns over the street, the nearest cut off by the edge of the picture
  form(ctx, limb([[-40, 60], [520, 150], [1180, 96], [1990, -60]], [3, 3, 3, 3], 40), '#150f2c');
  [[396, 128, 30], [1700, 70, 74]].forEach(([x, y, r], i) => lantern(ctx, x, y, r, t, i));
  // you, both hands on the glass, your breath in front of your nose
  const at = [1.12, 0, 0.62];
  const [x, y, k] = cam.put(at);
  shadowOn(ctx, cam, at, 1.74, [0.42, 1.25], (c) => personS(c, 0, 0, 1000, { look: flatLook('#140c34'), flip: true }), 0.62);
  put(ctx, x, y, (k * 1.74) / 1000, (c) => {
    const press = xo(lin(m.start + 0.7, m.start + 1.3, t));
    const lean = mix(0.02, 0.1, press) + 0.012 * osc(t, 1, 0, 2.1);
    const pat = 10 * Math.max(0, osc(t, 1, 0, 6.28));
    // two flat hands on the glass, one higher than the other
    const onGlass = (shoulder, elbow, palm, side, more) => jointedArm(c, WHO.you.look, { shoulder: [shoulder[0] - 70 * lean, shoulder[1]], elbow, palm, wide: 40, size: 132, sun: [-1, -0.2], lit: 0.9, side, pose: mixPose(POSE.open, POSE.spread, 0.5), yaw: side === 'left' ? 214 : 146, t, ...more });
    onGlass([-22, -758], [-138, -742], [-236, -894 + pat], 'left', { under: true, twist: 22 });
    personS(c, 0, 0, 1000, { ...WHO.you, t, flip: true, bow: lean, nod: 0.1, arms: 'none', r: 1, l: 0.1, shade: 1, front: 1 });
    onGlass([10, -752], [-66, -610], [-212, -712 - pat], 'right', { over: true, twist: 38 });
    const breath = Math.max(0, Math.sin(t * 2.1)) * press;
    halo(c, -196, -880, 92, '#ffffff', 0.5 * breath, { flat: 1.2, grain: 0.35 });
  });
  const [gx, gy] = cam.put([-1.8, 1.7, 0]);
  gloom(ctx, gx, gy, { near: 520, far: 1650, a: 0.5, tone: '#2a1c58' });
  if (opens < 1) veil(ctx, 1 - opens, '#0b0820');
}
/** The lit door of the bathroom opens wider and wider and the street at night lies behind it. Its light tips over on the way and is the sign above the shop */
export const doorToSign = way(0.42, 1.15, (ctx, u, { t, s, next, start }) => {
  const now = t - start;
  const m = times(next);
  const [a, b, c, d] = doorInTheHall(t, s);
  const wide = s2(lin(0.1, 0.92, now));
  const all = [[-90, -90], [W + 90, -90], [W + 90, H + 90], [-90, H + 90]];
  const gap = [a, b, c, d].map(([x, y], i) => [mix(x, all[i][0], wide), mix(y, all[i][1], wide)]);
  if (wide < 1) { hallway(ctx, t, s); veil(ctx, 0.6 * s2(lin(0.04, 0.5, now)), '#0b0820'); }
  if (wide >= 1) shop(ctx, t, next, { on: s2(lin(0.85, 1.1, now)) });
  else if (wide > 0) {
    const street = page(4, (q) => shop(q, t, next, { on: 0 }));
    for (let i = 0; i < 4; i++) form(ctx, limb([gap[i], gap[(i + 1) % 4]], [15, 15], 6), '#ffe0a0');
    inside(ctx, gap, (q) => { q.drawImage(street, 0, 0); veil(q, 1 - s2(lin(0.1, 0.42, now)), '#fff0c4'); });
  }
  const go = q4(lin(0.12, 0.98, now));
  const from = [d, a, b, c]; // the door lies down on its side
  const to = quadOf(viewAt(t, m), SIGN);
  const quad = from.map(([x, y], i) => [mix(x, to[i][0], go) + 90 * Math.sin(Math.PI * go) * (i < 2 ? 1 : -1), mix(y, to[i][1], go)]);
  const a1 = s2(lin(0, 0.1, now)) * (1 - s2(lin(0.8, 1.08, now)));
  if (a1 <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a1;
  const middle = quad.reduce((p, q) => [p[0] + q[0] / 4, p[1] + q[1] / 4], [0, 0]);
  halo(ctx, middle[0], middle[1], 520, go > 0.5 ? PINK : '#ffd487', 0.5, { grain: 0.3, flat: mix(1.4, 0.6, go) });
  form(ctx, quad, go > 0.5 ? '#ffd3ec' : '#fff0c4', sh(middle[0], middle[1] - 200, middle[0], middle[1] + 200, '#ffffff', 0.6));
  ctx.restore();
});
/** The board of the sign on the screen, for the way to Phoenix */
export const signOnScreen = (t, s) => quadOf(viewAt(t, times(s)), SIGN);
export const signOn = (ctx, quad, t, s) => sign(ctx, quad, t, times(s), 1);
