// Row 2.39: Phoenix in the blue hour. The last orange lies behind the mountains, a car stands at the edge of the road, 14 shines in its dome, and its door opens by itself.
// Then the camera goes round its nose and in through the windscreen.
import {
  blob, circlePts, form, H, halo, limb, lin, memo, mix, plate, prng, q4, s2, sh, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { box, camera, gloom, heard, mid, onQuad, page, way } from './s2b_parts.mjs';
import { car, windscreen } from './s2b_car.mjs';
import { emptySeat } from './s2b_ride.mjs';
import { shop, signOn, signOnScreen } from './s2b_shop.mjs';

const times = (s) => { const w = heard(s, '2.39'); return { start: s.r('2.39') - 0.35, phoenix: w('Phoenix'), into: w('get into'), fourteen: w('fourteen'), tonight: w('tonight'), e: s.r('2.40') }; };
const SIDE = { eye: [-2.35, 0.62, 5.2], at: [0.05, 1.12, 0], f: 1420, cx: 1120, cy: 590 };
const viewAt = (t, m, round = 0) => {
  const u = lin(m.start, m.e, t);
  const from = [SIDE.eye[0] - 0.2 + 1.1 * u, SIDE.eye[1], SIDE.eye[2] + 0.2 - 0.8 * u];
  if (round <= 0) return camera({ ...SIDE, eye: from });
  // round the front wing: the angle runs evenly, so the car seems to turn before us
  const angle = mix(Math.atan2(from[2], from[0]), 0, round);
  const far = mix(Math.hypot(from[0], from[2]), 1.5, round ** 2.2);
  const eye = [mix(0, 1.05, round) + far * Math.cos(angle) * (1 + 0.25 * Math.sin(Math.PI * round)), mix(0.62, 1.52, s2(round)), far * Math.sin(angle)];
  return camera({ eye, at: mid(SIDE.at, [0.2, 1.24, 0], s2(round)), f: mix(1420, 1300, round), cx: mix(1120, 960, s2(round)), cy: mix(590, 540, round) });
};
// ── the evening round about, laid out by direction so that it turns with the camera ──
const sky = () => memo('2b phoenix sky', () => plate(1500, 780, (x, y) => 0.05 + 0.92 * Math.exp(-(((780 - y) / 280) ** 1.25)), [[0, '#101846'], [0.25, '#22307a'], [0.5, '#5a4a9a'], [0.72, '#c0607e'], [0.88, '#ff9a5a'], [1, '#ffd08a']], { grain: 0.2, seed: 39 }));
function evening(ctx, cam, t) {
  const toward = Math.atan2(cam.look[0] - cam.eye[0], -(cam.look[2] - cam.eye[2])); // 0 = into the depth, plus = to the right
  const [cx, horizon] = cam.put([cam.eye[0] + Math.sin(toward) * 900, cam.eye[1], cam.eye[2] - Math.cos(toward) * 900]);
  const xOf = (angle) => cx + Math.tan(Math.max(-1.35, Math.min(1.35, angle - toward))) * cam.f;
  ctx.drawImage(sky(), -20, horizon - 1000, W + 40, 1010);
  const random = prng(77);
  for (let i = 0; i < 60; i++) { const [a, b, r] = [random() * 5 - 2.5, random(), random()]; const x = xOf(a); if (Math.abs(a - toward) < 1.1) form(ctx, circlePts(x, horizon - 300 - b * 650, 1.3 + 1.8 * r * (0.7 + 0.3 * Math.sin(t * 3 + i)), 8), '#dfe6ff'); }
  const range = (height, rough, seed, colour, ...steps) => {
    const points = [];
    for (let i = 0; i <= 60; i++) { const a = toward - 1.1 + (2.2 * i) / 60; points.push([xOf(a), horizon - height * (0.55 + 0.3 * Math.sin(a * 3.1 + seed) + 0.17 * Math.sin(a * 7.3 + seed * 2) + rough * Math.sin(a * 19 + seed))]); }
    form(ctx, [...points, [W + 200, horizon + 8], [-200, horizon + 8]], colour, ...steps);
  };
  halo(ctx, xOf(0.42), horizon - 10, 760, '#ffb060', 0.55, { flat: 0.4, grain: 0.3 });
  range(230, 0.05, 1, '#6a4a86', sh(0, horizon - 30, 0, horizon - 230, '#e0787a', 0.5));
  range(130, 0.06, 4, '#33296a');
  form(ctx, box(-80, horizon, W + 160, H), '#2b2558', sh(0, horizon, 0, horizon + 260, '#7a4d78', 0.7));
  return { horizon, xOf };
}
function cactus(ctx, x, y, h, lit) {
  const w = h * 0.07;
  const colour = '#141438';
  const arm = (points, radii) => { form(ctx, limb(points, radii, 40), colour, sh(points.at(-1)[0] + w * 0.95, 0, points.at(-1)[0] + w * 0.25, 0, lit, 0.75)); };
  arm([[x - h * 0.02, y - h * 0.34], [x - h * 0.23, y - h * 0.4], [x - h * 0.25, y - h * 0.72]], [w * 0.62, w * 0.66, w * 0.56]);
  arm([[x, y - h * 0.24], [x + h * 0.2, y - h * 0.32], [x + h * 0.22, y - h * 0.58]], [w * 0.6, w * 0.62, w * 0.52]);
  arm([[x, y], [x, y - h * 0.5], [x, y - h]], [w, w, w * 0.86]);
  for (const v of [-0.5, 0, 0.5]) form(ctx, limb([[x + v * w, y], [x + v * w, y - h * 0.96]], [w * 0.05, w * 0.04], 8), 'rgba(90,82,150,0.6)');
}
export function phoenix(ctx, t, s, { round = 0, withWord = true } = {}) {
  const m = times(s);
  const cam = viewAt(t, m, round);
  const { horizon, xOf } = evening(ctx, cam, t);
  if (withWord && round < 0.5) type(ctx, 'PHOENIX', xOf(0.26), horizon - 452, { size: 190, sp: 26, align: 'center', color: '#fff0d2', a: xo(lin(m.phoenix - 0.15, m.phoenix + 0.35, t)) * (1 - lin(0.1, 0.4, round)) });
  // road and kerb
  cam.face(ctx, [[-40, 0, 2.4], [40, 0, 2.4], [40, 0, -3], [-40, 0, -3]], '#1d1a48', sh(0, horizon, 0, horizon + 420, '#c4707e', 0.6)); // on the screen: in the room its direction would tip over while we go round
  cam.face(ctx, [[-40, 0.01, 1.7], [40, 0.01, 1.7], [40, 0.01, 1.52], [-40, 0.01, 1.52]], '#8f78a8', cam.sh([2, 0, 1.5], [-2, 0, 1.6], '#ffcfa0', 0.6));
  for (let x = -20; x < 20; x += 2.4) cam.face(ctx, [[x, 0.01, -2.2], [x + 1.3, 0.01, -2.2], [x + 1.3, 0.01, -2.32], [x, 0.01, -2.32]], '#c9a0a0');
  for (const [X, Z, h] of [[4.6, -9, 3.6], [8.5, -7, 3.1], [-7, -12, 4.2], [12, -16, 4.8], [0.8, -20, 4.4], [-13, 5, 3.6]]) { const [x, y, k, depth] = cam.put([X, 0, Z]); if (depth > 2) cactus(ctx, x, y, h * k, '#a05a80'); }
  const door = q4(lin(m.fourteen - 0.25, m.tonight + 0.15, t)) * (1 - s2(lin(0.1, 0.55, round)));
  const glow = lin(m.fourteen - 0.3, m.fourteen + 0.1, t);
  if (door > 0.05) { // the light from inside falls out of the door onto the road
    cam.face(ctx, [[-1.1, 0.012, 0.95], [-0.15, 0.012, 0.95], [0.2, 0.012, 3.5], [-2.0, 0.012, 3.5]], null, cam.sh([-0.7, 0, 0.9], [-0.9, 0, 3.4], '#ffc98a', 0.85 * door));
  }
  car(ctx, cam, { door, on: 0.82 + 0.18 * Math.sin(t * 2), glow, lamps: lin(m.start + 0.5, m.start + 0.8, t) });
  if (round < 0.75) { // the nearest cactus and dry grass at the edge of the road
    const [x, y, k, depth] = cam.put([-3.0, -0.3, 2.35]);
    if (depth > 0.5) cactus(ctx, x, y, 2.5 * k, '#a8577c');
    const sinks = 1600 * round; // the grass leaves downwards as we set off
    if (sinks < 140) for (let i = 0; i < 26; i++) { const gx = 20 + i * 24 + 9 * Math.sin(i * 5); form(ctx, (q) => blob(q, [[gx - 6, H + 20 + sinks, 1], [gx + 14 * Math.sin(i * 3 + t * 1.3), H + sinks - 60 - 60 * ((i * 7) % 5) / 5, 1], [gx + 8, H + 20 + sinks, 1]]), '#0f0f2e'); }
  }
  const [lx, ly] = cam.put([-0.3, 1.2, 0.5]);
  gloom(ctx, lx, ly - 60, { near: 520, far: 1650, a: 0.42, tone: '#2a2460' });
}
/** The board with the price shrinks into the dome on the roof, the street of Phoenix comes up from below and takes the shop with it */
export const signToDome = way(0.36, 1.12, (ctx, u, { t, s, next }) => {
  const m = times(next);
  const cam = viewAt(t, m);
  const rise = q4(lin(0.02, 0.86, u));
  ctx.drawImage(page(0, (c) => shop(c, t, s, { board: false })), 0, -H * 0.55 * rise);
  const top = H * (1 - rise);
  ctx.save();
  ctx.translate(0, top);
  ctx.beginPath();
  ctx.rect(0, 0, W, H);
  ctx.clip();
  phoenix(ctx, t, next, { withWord: t > m.phoenix - 0.15 });
  ctx.restore();
  form(ctx, box(0, top - 90, W, 90), null, sh(0, top, 0, top - 90, '#0b0a26', 0.7 * (1 - rise)));
  const go = q4(lin(0.04, 0.92, u));
  const from = signOnScreen(t, s);
  const [dx, dy, k] = cam.put([-0.28, 1.545, 0]);
  const [w, h] = [0.3 * k, 0.4 * k];
  const to = [[dx - w * 0.6, dy - h + top], [dx + w * 0.6, dy - h + top], [dx + w, dy + top], [dx - w, dy + top]];
  const quad = from.map(([x, y], i) => [mix(x, to[i][0], go), mix(y, to[i][1], go) - 60 * Math.sin(Math.PI * go)]);
  const left = 1 - s2(lin(0.84, 0.98, u));
  if (left <= 0) return;
  ctx.save();
  ctx.globalAlpha *= left;
  halo(ctx, (quad[0][0] + quad[2][0]) / 2, (quad[0][1] + quad[2][1]) / 2, 420 * (1 - go * 0.6), '#7fe4ff', 0.4 * lin(0, 0.2, go), { grain: 0.2 });
  signOn(ctx, quad, t, s);
  ctx.restore();
});
/** Round the nose of the car and in through its windscreen */
export const roundTheNose = way(0.45, 1.5, (ctx, u, { t, s, next }) => {
  const m = times(s);
  const round = s2(lin(0, 0.86, u));
  const cam = viewAt(t, m, Math.max(0.001, round));
  phoenix(ctx, t, s, { round: Math.max(0.001, round) });
  const opens = lin(0.52, 0.72, u);
  if (opens <= 0) return;
  const glass = windscreen(cam);
  const settle = q4(lin(0.66, 1, u));
  const full = [[196 - 136, -20], [1724 + 136, -20], [1980, 1100], [-60, 1100]];
  const quad = glass.map(([x, y], i) => [mix(x, full[i][0], settle), mix(y, full[i][1], settle)]);
  const end = [[0, 0], [W, 0], [W, H], [0, H]];
  const last = quad.map(([x, y], i) => [mix(x, end[i][0], settle), mix(y, end[i][1], settle)]);
  ctx.save();
  ctx.globalAlpha *= opens;
  onQuad(ctx, page(3, (c) => emptySeat(c, t, next)), last, { nu: 8, nv: 6, over: 1 });
  ctx.restore();
});
