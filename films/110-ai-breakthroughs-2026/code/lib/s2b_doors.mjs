// Rows 2.43 and 2.44. Ninety rides a minute are one every two thirds of a second, and that is exactly how fast the doors fall shut here: klack, klack, klack, from far away to right in front of us.
// The last window is yours. We travel along outside of it: you stare at the wheel that turns by itself, sink back, and at the end your hood leans on the glass.
import {
  blob, circlePts, form, H, halo, limb, lin, mix, osc, personS, plate, memo, prng, q4, rrPts, s2, sh, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { WHO } from './look.mjs';
import { arm, box, camera, gloom, grow, heard, inside, onQuad, page, placed, put, ramp, veil, way } from './s2b_parts.mjs';
import { car, doorWindow, PAINT } from './s2b_car.mjs';
import { outside, wheel } from './s2b_ride.mjs';

/** One ride every 60 / 90 seconds */
export const EVERY = 60 / 90;
const times = (s) => {
  const [a, b] = [heard(s, '2.43'), heard(s, '2.44')];
  return { start: s.r('2.43') - 0.76, first: s.r('2.43') + 0.12, december: a('December'), worked: a('it worked'), ninety: a('ninety'), minute: a('a minute'), stare: b('stare'), wheel: b('steering wheel'), then: b('and then'), window: b('window'), me: s.r('2.44'), e: s.r('2.45') };
};
// ── a yard full of cars at night, one lamp for every second car ──
const NIGHT = { base: '#48548e', light: '#ffc88a', dark: '#0e1334', glass: '#161d48' };
const GAP = 3.05; // metres from one car to the next
const COUNT = 9;
/** Second at which door i falls shut: the far ones first, then nearer and nearer. i = 0 is the car right in front of us */
const shutsAt = (i, m) => m.first + (COUNT - 1 - i - 2) * EVERY;
const viewAt = (t, m) => camera({ eye: [2.0 - 0.95 * lin(m.start, m.me, t), 2.75, 6.7 - 0.3 * lin(m.start, m.me, t)], at: [-2.9, 0.2, -4.6], f: 1330, cx: 930, cy: 600 });
/** They stand side by side and look to the right, the row runs away from us to the left, so every door can be seen */
const spot = (i) => ({ x: 0.5 - i * 2.5, z: 0.6 - i * GAP });
function yard(ctx, cam, t, m) {
  const far = cam.put([12, 0, -60]);
  form(ctx, box(-80, -80, W + 160, H + 160), '#0c1236', sh(0, far[1], 0, 0, '#2c3c86', 0.75));
  const random = prng(43);
  for (let i = 0; i < 44; i++) form(ctx, circlePts(random() * W, random() * (far[1] - 60), 1 + 1.6 * random(), 7), '#cfd9ff');
  form(ctx, box(-80, far[1], W + 160, H), '#1b1f4c', sh(0, H, 0, far[1] + 60, '#0b0d2a', 0.8));
  form(ctx, [[-80, far[1] + 4], [260, far[1] - 34], [620, far[1] - 12], [980, far[1] - 52], [1500, far[1] - 18], [2000, far[1] - 40], [2000, far[1] + 6]], '#101540');
  for (let i = -1; i < 12; i++) { const z = 0.6 - i * GAP + GAP / 2; const { x } = spot(i - 0.5); cam.face(ctx, [[x - 2.7, 0.004, z], [x + 2.9, 0.004, z], [x + 2.9, 0.004, z - 0.1], [x - 2.7, 0.004, z - 0.1]], 'rgba(190,198,240,0.5)'); }
}
function lampPost(ctx, cam, x, z) {
  const [bx, by, k, depth] = cam.put([x, 0, z]);
  if (depth < 1) return;
  const [tx, ty] = cam.put([x, 4.3, z]);
  form(ctx, limb([[bx, by], [tx, ty]], [0.07 * k, 0.045 * k], 10), '#0c1030', sh(tx - 0.1 * k, 0, tx + 0.04 * k, 0, '#ffb873', 0.6));
  form(ctx, limb([[tx, ty], [tx - 0.75 * k, ty - 0.05 * k]], [0.045 * k, 0.05 * k], 10), '#0c1030');
  const [lx, ly] = [tx - 0.7 * k, ty];
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  form(ctx, [[lx - 0.14 * k, ly], [lx + 0.14 * k, ly], [lx + 1.9 * k, by + 0.2 * k], [lx - 1.9 * k, by + 0.2 * k]], null, sh(lx, ly, lx, by + 0.1 * k, '#ff9f55', 0.42));
  form(ctx, (q) => q.ellipse(lx, by + 0.1 * k, 2.1 * k, 0.5 * k, 0, 0, 6.29), null, sh(lx, by - 0.4 * k, lx, by + 0.7 * k, '#ffab66', 0.55));
  ctx.restore();
  halo(ctx, lx, ly, 0.7 * k, '#ffc487', 0.85, { grain: 0.15 });
  form(ctx, (q) => q.ellipse(lx, ly, 0.2 * k, 0.07 * k, 0, 0, 6.29), '#fff2d8');
}
/** ninety 0..1 in real time. near = without the first car, for the way into its window */
export function yardOfDoors(ctx, t, s) {
  const m = times(s);
  const cam = viewAt(t, m);
  yard(ctx, cam, t, m);
  // the two lines hang in the sky like the board of an airport
  const u = xo(lin(m.ninety - 0.12, m.ninety + 0.3, t));
  type(ctx, '90 RIDES A MINUTE', 1310, 190, { size: 122, align: 'center', color: '#fff0d6', a: u });
  type(ctx, 'REAL TIME', 1310, 252, { size: 32, font: 'sans', weight: 700, sp: 9, align: 'center', color: '#ffcf9a', a: xo(lin(m.first - 0.3, m.first + 0.1, t)) });
  for (let i = COUNT - 1; i >= 0; i--) {
    const at = spot(i);
    if (i % 2 === 0) lampPost(ctx, cam, at.x - 3.3, at.z - GAP / 2);
    const shut = shutsAt(i, m);
    const since = t - shut;
    // it falls shut in a tenth of a second, the whole car nods, then it drives off to the right and is gone
    const door = since < -0.13 ? 1 : since < 0 ? 1 - ((since + 0.13) / 0.13) ** 2 : 0;
    const nod = since > 0 ? 0.02 * Math.exp(-since * 9) * Math.cos(since * 34) : 0;
    const go = i === 0 ? 0 : Math.max(0, since - 0.32);
    const x = at.x + 3.4 * go ** 2;
    const depth = cam.depth([x, 0.5, at.z]);
    if (depth < 0.6 || cam.put([x - 2.4, 0.5, at.z])[0] > W + 120) continue;
    if (door > 0.05) cam.face(ctx, [[x - 1.1, 0.01, at.z + 0.95], [x - 0.15, 0.01, at.z + 0.95], [x + 0.1, 0.01, at.z + 2.1], [x - 1.7, 0.01, at.z + 2.1]], null, cam.sh([x - 0.6, 0, at.z + 0.9], [x - 0.7, 0, at.z + 2.1], '#ffc98a', 0.8 * door));
    ctx.save();
    if (nod) { const [cx, cy, k] = cam.put([x, 0, at.z]); ctx.translate(cx, cy); ctx.rotate(nod * 0.5); ctx.translate(-cx, -cy + nod * k * 0.5); }
    car(ctx, cam, { x, z: at.z, door, glow: 0.35 + 0.65 * door, simple: i > 2, tone: NIGHT, spin: go * 9, lamps: since > 0.1 ? 1 : 0 });
    ctx.restore();
    if (since > 0 && since < 0.22) { // klack: a short ring of air at the edge of the door
      const [cx, cy, k] = cam.put([x - 1.1, 0.8, at.z + 1]);
      const r = (0.12 + 1.5 * since) * k;
      ctx.save();
      ctx.globalAlpha *= 1 - since / 0.22;
      for (const a of [2.5, 3.14, 3.78]) form(ctx, limb([[cx + r * Math.cos(a), cy + r * Math.sin(a)], [cx + r * 1.5 * Math.cos(a), cy + r * 1.5 * Math.sin(a)]], [0.02 * k, 0.012 * k], 6), '#fff0d0');
      ctx.restore();
    }
  }
  const [lx, ly] = cam.put([1, 0.8, -3]);
  gloom(ctx, lx, ly, { near: 560, far: 1700, a: 0.5, tone: '#222a68' });
}
const nearWindow = (t, s) => doorWindow(viewAt(t, times(s)), spot(0).x, spot(0).z);
/** Out of the interview: it closes into the window of the nearest car, whose door still stands open a little */
export const clipToWindow = { k: 'fn', lead: 0.12, dur: 0.85, fn(ctx, u, clip, after, t, s) {
  after(ctx);
  const go = q4(lin(0, 0.92, u));
  const to = nearWindow(t, s);
  const quad = [[0, 0], [W, 0], [W, H], [0, H]].map(([x, y], i) => [mix(x, to[i][0], go), mix(y, to[i][1], go)]);
  ctx.save();
  ctx.globalAlpha *= 1 - lin(0.86, 1, u);
  onQuad(ctx, page(0, clip), quad, { nu: 8, nv: 6 });
  ctx.restore();
} };

// ── you in the back, seen from outside through the window of the last car ──
const GLASS = [[210, 1010, 1], [330, 190], [520, 120, 1], [1560, 120, 1], [1700, 200], [1760, 1010, 1]];
const paneDark = () => memo('2b cabin', () => plate(480, 270, (x, y) => 0.08 + 0.5 * Math.exp(-(((x - 350) / 130) ** 2 + ((y - 215) / 90) ** 2)), [[0, '#0a1a2e'], [0.4, '#143a4e'], [1, '#6fb4b4']], { grain: 0.25, seed: 244 }));
/** The seat at the wheel, plainly a thing: a flat angular headrest on two steel rods, daylight between it and the broad stitched back, and the belt hangs down empty */
function emptySeat(c) {
  for (const x of [1282, 1366]) form(c, box(x - 8, 440, 16, 130), '#7fa3a6', sh(x + 9, 0, x - 5, 0, '#f2fff6', 0.8));
  form(c, rrPts(1222, 356, 204, 112, 22, 60), '#1f4d59', sh(1430, 0, 1330, 0, '#d8f4e0', 0.6), sh(1215, 0, 1300, 0, '#081a26', 0.7), sh(0, 350, 0, 392, '#bfe6dc', 0.3));
  form(c, limb([[1244, 446], [1404, 446]], [2.5, 2.5], 6), 'rgba(8,24,34,0.6)');
  form(c, (q) => blob(q, [[1166, 1200, 1], [1172, 640], [1190, 566, 1], [1450, 558, 1], [1482, 640], [1510, 1200, 1]], { k: 0.3 }), '#1b4450', sh(1500, 0, 1350, 0, '#d8f4e0', 0.55), sh(1160, 0, 1270, 0, '#081a26', 0.7), sh(0, 556, 0, 610, '#bfe6dc', 0.35));
  for (const points of [[[1228, 584], [1222, 1200]], [[1424, 578], [1446, 1200]], [[1226, 700], [1428, 694]], [[1226, 820], [1434, 814]], [[1224, 940], [1440, 934]]]) form(c, limb(points, [3, 3], 10), 'rgba(8,24,34,0.6)');
  form(c, limb([[1258, 594], [1262, 660], [1256, 760], [1266, 846]], [13, 13, 13, 12], 24), '#a9c9c2', sh(1276, 0, 1250, 0, '#ffffff', 0.6), sh(0, 860, 0, 700, '#3d6068', 0.6));
  form(c, rrPts(1234, 572, 50, 28, 9, 30), '#0d2430', sh(0, 568, 0, 590, '#bfe6dc', 0.6)); // the guide it runs through
  form(c, rrPts(1248, 838, 36, 56, 8, 30), '#d5e4df', sh(1288, 836, 1256, 870, '#ffffff', 0.8), sh(1244, 900, 1268, 860, '#46626a', 0.7));
  form(c, box(1258, 866, 16, 12), '#1b3a46');
}
/** lean 0..1..2: 0 = bent forward to the wheel, 1 = sunk back, 2 = the hood leans on the glass */
export function backSeat(ctx, t, s, { opens = 1 } = {}) {
  const m = times(s);
  const back = s2(lin(m.wheel + 0.75, m.then - 0.05, t));
  const tilt = q4(lin(m.then - 0.05, m.window + 0.35, t));
  const bump = 3 * osc(t, 1, 0, 6) + 2 * osc(t, 1, 2, 9.4);
  form(ctx, box(-80, -80, W + 160, H + 160), '#123044');
  inside(ctx, (q) => blob(q, GLASS, { k: 0.3 }), (c) => {
    c.drawImage(paneDark(), 100, 40, 1760, 1040);
    // through the far window the desert goes by
    inside(c, rrPts(560, 210, 860, 300, 60, 90), (q) => outside(q, t, { x: 540, y: 200, w: 900, h: 330 }, -330, 3));
    form(c, limb([[540, 536], [1440, 536]], [16, 16], 8), '#1c4a58', sh(0, 516, 0, 546, '#bfe6dc', 0.5));
    c.save();
    c.translate(0, bump);
    // the bench on the left, the front seat with the wheel behind it on the right
    form(c, (q) => blob(q, [[150, 1200, 1], [150, 600], [230, 500], [380, 520], [470, 800], [560, 900], [1000, 920], [1010, 1200, 1]], { k: 0.42 }), '#21505a', sh(150, 500, 420, 760, '#9ed3cb', 0.4), sh(300, 1200, 300, 860, '#081a26', 0.8));
    const [wx, wy] = [1580, 640];
    halo(c, wx - 40, wy + 60, 420, '#d8f4e0', 0.42, { grain: 0.3 });
    c.save();
    c.translate(wx, wy);
    c.transform(0.42, 0.1, 0, 1, 0, 0);
    wheel(c, 0, 0, 210, 1.1 * Math.sin((t - 521) * 1.3) + 0.4 * Math.sin((t - 521) * 3.1));
    c.restore();
    emptySeat(c);
    // you: bent forward, then back, then with the hood against our glass
    const bow = mix(0.62, -0.06, back) - 0.05 * tilt;
    const near = mix(1, 1.24, tilt);
    put(c, 560 - 60 * back + 60 * tilt, 1410 + 150 * tilt, 1.36 * near, (q) => {
      personS(q, 0, 0, 1000, { ...WHO.you, t, sit: 1, bow, nod: mix(0.35, -0.1, back) - 0.32 * tilt, turn: mix(1, 0.94, back) - 0.46 * tilt, hood: 1, arms: 'none', l: 0.15, r: 1, shade: 0.9, front: 0.9 });
      const hip = [-30, -292];
      const swing = (p) => { const [dx, dy] = [p[0] - hip[0], p[1] + 210 - hip[1]]; return [hip[0] + dx * Math.cos(bow) - dy * Math.sin(bow), hip[1] + dx * Math.sin(bow) + dy * Math.cos(bow)]; };
      arm(q, WHO.you.look, swing([-10, -762]), [mix(212, 150, back), mix(-330, -318, back)], { bend: 1, rim: 1, lit: 0.9 });
    });
    c.restore();
    // what the glass shows of the world on our side: lamps and cacti glide over it
    c.save();
    c.globalAlpha *= 0.2;
    c.globalCompositeOperation = 'screen';
    outside(c, t, { x: 100, y: 60, w: 1760, h: 1000 }, 680, 6);
    c.restore();
    const pass = ((t - 521.6) * 0.55) % 1;
    halo(c, mix(-300, 2300, pass < 0 ? pass + 1 : pass), 260, 520, '#ffc78f', 0.38, { flat: 1.6, grain: 0.3 });
    const mist = ramp(m.window, m.window + 0.5, t);
    if (mist > 0) halo(c, 880, 560, 130, '#eafcff', 0.26 * mist * (0.6 + 0.4 * Math.sin(t * 2)), { flat: 1.1, grain: 0.4 });
    for (const [x, w] of [[520, 120], [700, 40], [1500, 90]]) form(c, [[x, 1040], [x + w, 1040], [x + w + 330, 100], [x + 330, 100]], 'rgba(214,240,255,0.07)');
  });
  // the door around it, wet with moonlight, its handle at the lower edge
  form(ctx, (q) => blob(q, [[-200, 1300, 1], [-200, 1034, 1], [2100, 1034, 1], [2100, 1300, 1]]), PAINT.base, sh(0, 1034, 0, 1080, '#d6e2ff', 0.7));
  for (const [wide, colour] of [[34, '#0a1526'], [5, 'rgba(150,178,240,0.6)']]) { // the rubber round the glass
    ctx.save();
    ctx.lineWidth = wide;
    ctx.strokeStyle = colour;
    ctx.beginPath();
    blob(ctx, GLASS, { k: 0.3 });
    ctx.stroke();
    ctx.restore();
  }
  gloom(ctx, 1000, 520, { near: 520, far: 1500, a: 0.5, tone: '#1a3354' });
  if (opens < 1) veil(ctx, 1 - opens, '#060d1a');
}
/** The box round GLASS: at first exactly this lies in the window of the car */
const PANE_BOX = [210, 120, 1760, 1010];
/** The last door falls shut, and its window comes to us until it is the picture. Only the glass with you behind it grows, the door round it takes on its new colour later */
export const windowToUs = way(0.5, 1.45, (ctx, u, { t, s, next }) => {
  const e = s2(lin(0.02, 0.97, u));
  const quad = nearWindow(t, s);
  const middle = quad.reduce((p, q) => [p[0] + q[0] / 4, p[1] + q[1] / 4], [0, 0]);
  const k = grow(1, 6.4, e);
  const lands = [mix(middle[0], 985, e), mix(middle[1], 565, e)];
  const settle = s2(lin(0.45, 0.97, u));
  const tint = s2(lin(0.52, 0.8, u)); // the paint of 2.43 turns into the paint of 2.44, then its door is there
  const door = s2(lin(0.8, 0.95, u));
  if (tint < 1) placed(ctx, (c) => yardOfDoors(c, t, s), k, middle, lands);
  if (tint >= 1) form(ctx, box(-80, -80, W + 160, H + 160), '#102b3f'); else veil(ctx, tint, '#102b3f');
  const on = lin(0.12, 0.34, u);
  if (on <= 0) return;
  const now = quad.map(([x, y]) => [lands[0] + (x - middle[0]) * k, lands[1] + (y - middle[1]) * k]);
  const [x0, y0, x1, y1] = PANE_BOX;
  const beyond = (x, y) => { // the corner of the whole picture, seen from the window
    const [a, b] = [(x - x0) / (x1 - x0), (y - y0) / (y1 - y0)];
    return [0, 1].map((i) => mix(mix(now[0][i], now[1][i], a), mix(now[3][i], now[2][i], a), b));
  };
  const target = [[0, 0], [W, 0], [W, H], [0, H]].map(([x, y]) => { const [bx, by] = beyond(x, y); return [mix(bx, x, settle), mix(by, y, settle)]; });
  const cabin = page(1, (c) => backSeat(c, t, next));
  const laid = (picture, a) => {
    if (a <= 0) return;
    ctx.save();
    ctx.globalAlpha *= a;
    onQuad(ctx, picture, target, { nu: 8, nv: 6, over: 1 });
    ctx.restore();
  };
  laid(cabin, door);
  if (door < 1) laid(page(2, (c) => inside(c, (q) => blob(q, GLASS, { k: 0.3 }), (q) => q.drawImage(cabin, 0, 0))), on);
});
/** The far window of the car on the screen, for the way to your window sill */
export const FAR_PANE = [[560, 210], [1420, 210], [1420, 510], [560, 510]];
