// Rows 1.48 and 1.49. Out through the window and up over wooden houses in the blue hour, a brass 21 beside a porch lamp. Then two people from behind on their porch step, and two and a half years pass on the tree in front of them.
// They are Samuel and Penelope, petrol and plum. We never see their faces.
import {
  art, blob, circlePts, form, halo, kf, limb, lin, memo, mix, mixHex, orb, personF, plate, prng, q4, rgba, s2, scaled, sh, spline, type, H, W, xo,
} from '../../../../bausatz/index.mjs';
import { AMBER, WHO } from './look.mjs';
import { painting, roomViewAt, thePainters } from './s1b_room.mjs';
import { ALL, block, box, camera, contact, inside, lamp, still, way } from './s1b_kit.mjs';

// ── 1.48, metres: the street runs away from us along Z, to the water tower ──
const dusk = () => memo('1b jersey sky', () => plate(W + 200, 1500, (x, y) => {
  const down = y / 1180;
  return 0.1 + 0.5 * down ** 1.6 + 0.62 * Math.exp(-(((y - 1190) / 210) ** 2)) * (0.25 + 0.75 * Math.exp(-(((x - 560) / 760) ** 2)));
}, [[0, '#0d1a4e'], [0.35, '#274690'], [0.6, '#6f7fc4'], [0.8, '#f0a58c'], [1, '#ffdca0']], { grain: 0.3, seed: 12 }));
const TONES = [
  ['#4d6ba6', '#a9c4f4', '#1c2c62'], ['#59699a', '#c4cdf0', '#23305e'], ['#3f7590', '#a4dbe6', '#173a5a'], ['#6a628f', '#cfc0ee', '#2b2a5c'], ['#54709c', '#b6d2f0', '#1f3466'],
];
/** A narrow wooden house with its gable to us. lights: [[share across, height, on], …] on the gable */
function home(ctx, cam, [x0, x1, z0, z1], h, tone, lights, near = false) {
  const [base, lit, deep] = TONES[tone];
  const mx = (x0 + x1) / 2;
  const top = h + (x1 - x0) * 0.62;
  const A = [x0 - 0.4, x1 + 0.4];
  const face = (p, colour, ...steps) => cam.face(ctx, p, colour, ...steps);
  // walls beside the street, then the roof, then the gable
  if (cam.eye[0] > x1) face([[x1, 0, z0], [x1, 0, z1], [x1, h, z1], [x1, h, z0]], mixHex(base, deep, 0.45));
  if (cam.eye[0] < x0) face([[x0, 0, z0], [x0, 0, z1], [x0, h, z1], [x0, h, z0]], mixHex(base, lit, 0.12), cam.sh([x0, h, z1], [x0, 0, z0], deep, 0.4));
  const roof = [[A[0], h - 0.25, 1], [A[1], h - 0.25, -1]];
  for (const [x, y, s] of cam.eye[0] > mx ? roof : roof.toReversed()) face([[x, y, z0], [mx, top, z0], [mx, top, z1 + 0.35], [x, y, z1 + 0.35]], s > 0 ? '#33427e' : '#212c62', s > 0 ? cam.sh([x, y, z1], [mx, top, z0], '#93a2e4', 0.55) : cam.sh([mx, top, z1], [x, y, z1], '#6f7fcf', 0.5));
  face([[x0, 0, z1], [x1, 0, z1], [x1, h, z1], [mx, top - 0.3, z1], [x0, h, z1]], base, cam.sh([x0, h, z1], [mx, h * 0.6, z1], lit, 0.5), cam.sh([x1 + 0.4, 0, z1], [mx, h * 0.5, z1], deep, 0.8));
  if (near) for (let y = 0.3; y < top - 0.8; y += 0.32) { const cut = y > h ? (y - h) / (top - h) : 0; face([[mix(x0, mx, cut), y, z1 + 0.01], [mix(x1, mx, cut), y, z1 + 0.01], [mix(x1, mx, cut), y + 0.035, z1 + 0.01], [mix(x0, mx, cut), y + 0.035, z1 + 0.01]], rgba(deep, 0.55)); }
  // white barge boards catch the last light
  for (const [x, s] of [[A[0], 1], [A[1], -1]]) face([[x, h - 0.35, z1 + 0.36], [mx, top - 0.02, z1 + 0.36], [mx, top - 0.36, z1 + 0.36], [x, h - 0.66, z1 + 0.36]], s > 0 ? '#dfe4fa' : '#8b98cf');
  for (const [u, y, on, w = 0.9, tall = 1.5] of lights) {
    const x = mix(x0, x1, u);
    face([[x - w / 2 - 0.12, y - 0.12, z1 + 0.02], [x + w / 2 + 0.12, y - 0.12, z1 + 0.02], [x + w / 2 + 0.12, y + tall + 0.12, z1 + 0.02], [x - w / 2 - 0.12, y + tall + 0.12, z1 + 0.02]], '#d4daf4');
    face([[x - w / 2, y, z1 + 0.03], [x + w / 2, y, z1 + 0.03], [x + w / 2, y + tall, z1 + 0.03], [x - w / 2, y + tall, z1 + 0.03]], on ? '#ffc27a' : '#1a2552', cam.sh([x, y + tall, z1], [x, y, z1], on ? '#fff0c4' : '#5f74bf', 0.7));
    if (near) { face([[x - 0.03, y, z1 + 0.04], [x + 0.03, y, z1 + 0.04], [x + 0.03, y + tall, z1 + 0.04], [x - 0.03, y + tall, z1 + 0.04]], '#d4daf4'); face([[x - w / 2, y + tall / 2, z1 + 0.04], [x + w / 2, y + tall / 2, z1 + 0.04], [x + w / 2, y + tall / 2 + 0.06, z1 + 0.04], [x - w / 2, y + tall / 2 + 0.06, z1 + 0.04]], '#d4daf4'); }
  }
}
function waterTower(ctx, cam, named) {
  const [X, Z, r, y0] = [-11.5, -29, 6.0, 10.2];
  const [x, y, k] = cam.put([X, y0, Z]);
  const foot = cam.put([X, 0, Z])[1];
  for (const s of [-0.72, -0.26, 0.26, 0.72]) form(ctx, limb([[x + s * r * k, y + 1.4 * k], [x + s * r * 1.2 * k, foot]], [0.2 * k, 0.2 * k], 4), '#2b3a7c', sh(x - r * k, 0, x, 0, '#ffc9a0', 0.45));
  for (const u of [0.35, 0.7]) form(ctx, limb([[x - r * 0.8 * k, mix(y + 1.4 * k, foot, u)], [x + r * 0.8 * k, mix(y + 1.4 * k, foot, u)]], [0.09 * k, 0.09 * k], 4), '#2b3a7c');
  form(ctx, limb([[x, y + 1.6 * k], [x, foot]], [0.55 * k, 0.55 * k], 4), '#34468c');
  const tank = (c) => { c.moveTo(x - r * k, y); c.lineTo(x - r * k, y - 6.4 * k); c.quadraticCurveTo(x - r * 0.86 * k, y - 8.2 * k, x, y - 10.4 * k); c.quadraticCurveTo(x + r * 0.86 * k, y - 8.2 * k, x + r * k, y - 6.4 * k); c.lineTo(x + r * k, y); c.quadraticCurveTo(x + r * 0.8 * k, y + 2.2 * k, x, y + 2.6 * k); c.quadraticCurveTo(x - r * 0.8 * k, y + 2.2 * k, x - r * k, y); c.closePath(); };
  form(ctx, tank, '#7f95d4', sh(x - r * 1.05 * k, 0, x - r * 0.1 * k, 0, '#ffd9b4', 0.95), sh(x + r * 1.05 * k, 0, x + r * 0.1 * k, 0, '#27377c', 0.9));
  form(ctx, box(x - r * 1.06 * k, y + 0.1 * k, r * 2.12 * k, 0.3 * k), '#35468f', sh(x - r * k, 0, x, 0, '#ffd9b4', 0.7));
  if (named > 0) { ctx.save(); ctx.globalAlpha *= named; type(ctx, 'NEW', x, y - 3.75 * k, { size: 3.5 * k, align: 'center', color: '#16225a' }); type(ctx, 'JERSEY', x, y - 0.65 * k, { size: 3.5 * k, align: 'center', color: '#16225a' }); ctx.restore(); }
}
export const DIGITS21 = (c, size, lit = 1) => { // brass digits, foot at 0, 0
  for (let i = 5; i > 0; i--) type(c, '21', size * 0.012 * i, size * 0.012 * i, { size, align: 'center', color: '#4a3014' });
  type(c, '21', 0, 0, { size, align: 'center', color: lit ? '#f0c878' : '#c79a50' });
  type(c, '21', -size * 0.008, -size * 0.008, { size, align: 'center', color: 'rgba(255,240,200,0.35)' });
};
const P = [3.2, 10.0, -7, 3.2]; // house 21
export const jerseyTimes = (s) => ({ start: s.a, end: s.b, number: s.w('twenty-one'), two: s.w('two people'), jersey: s.w('new jersey') });

export function overTheHouses(ctx, t, when) {
  const u = s2(lin(when.start - 0.9, when.end + 0.4, t));
  const cam = camera({ eye: [mix(-0.4, -2.6, u), mix(4.4, 9.0, u), mix(11.5, 17.6, u)], at: [mix(0.4, 1.0, u), mix(6.0, 5.5, u), -9], f: 1330, cy: 500 });
  const far = cam.put([0, cam.eye[1], -9000])[1];
  ctx.drawImage(dusk(), -100, far - 1190);
  form(ctx, box(-80, far, W + 160, H), '#26356f');
  // hills and the far lights of the town
  form(ctx, (c) => blob(c, [[-90, far + 60, 1], [-90, far - 16, 1], [300, far - 30], [760, far - 10], [1200, far - 34], [1700, far - 12], [W + 90, far - 26, 1], [W + 90, far + 60, 1]]), '#3a4c94', sh(300, far - 40, 700, far + 30, '#c98fa8', 0.5));
  // ground, street and pavements
  cam.face(ctx, [[-70, 0, -70], [70, 0, -70], [70, 0, 16], [-70, 0, 16]], '#25346e', cam.sh([-24, 0, -34], [4, 0, -6], '#7f6f9c', 0.4));
  cam.face(ctx, [[-2.9, 0.01, -70], [2.2, 0.01, -70], [2.2, 0.01, 16], [-2.9, 0.01, 16]], '#3a4a8c', cam.sh([-0.4, 0, -44], [0, 0, 4], '#f0b094', 0.6));
  for (let z = -40; z < 12; z += 3.2) cam.face(ctx, [[-0.42, 0.02, z], [-0.24, 0.02, z], [-0.24, 0.02, z + 1.4], [-0.42, 0.02, z + 1.4]], '#aab4e4');
  waterTower(ctx, cam, s2(lin(when.jersey - 0.72, when.jersey - 0.38, t)));
  const L = (i) => [[0.3, 1.2, (i * 5) % 3 === 0], [0.7, 1.2, i % 2 === 0], [0.3, 4.1, i % 3 === 1], [0.7, 4.1, (i * 7) % 4 === 0]];
  for (let row = 5; row >= 0; row--) { // from the far end to us
    const z = -11 - row * 7.6;
    home(ctx, cam, [13.5, 19.5, z - 5, z + 0.6], 6.2, (row + 1) % 5, L(row + 3));
    home(ctx, cam, [-24, -18, z - 5, z + 0.4], 6.0, (row + 3) % 5, L(row + 1));
    home(ctx, cam, [-13.4 + (row > 1 ? 0 : 0), -7.2, z - 5.4, z], 5.6, row % 5, L(row));
    home(ctx, cam, [4.2, 10.4, z - 5.4, z], 6.4, (row + 2) % 5, L(row + 2));
    // bare street lamps with a warm head
    const [lx, ly, lk] = cam.put([-3.8, 4.6, z + 1.2]); const [, gy] = cam.put([-3.8, 0, z + 1.2]);
    form(ctx, limb([[lx, gy], [lx, ly], [lx + 0.9 * lk, ly - 0.2 * lk]], [0.07 * lk, 0.06 * lk, 0.05 * lk], 14), '#1a2658'); halo(ctx, lx + 0.9 * lk, ly, 1.8 * lk, AMBER.light, 0.75); form(ctx, circlePts(lx + 0.9 * lk, ly - 0.1 * lk, 0.16 * lk, 14), '#fff0cc');
  }
  home(ctx, cam, [-14.4, -7.8, -7.5, -1.6], 5.8, 3, L(4), true);
  // the first house on the right: number 21
  home(ctx, cam, P, 6.4, 2, [[0.17, 4.4, 1, 1.0, 1.6], [0.83, 4.4, 0, 1.0, 1.6], [0.76, 0.9, 1, 1.4, 1.5]], true);
  const z = P[3];
  // porch: its roof, two posts, the door and the lamp
  const warm = 0.9 + 0.05 * Math.sin(t * 9) * Math.sin(t * 3.1);
  cam.face(ctx, [[4.1, 0.3, z + 0.03], [5.3, 0.3, z + 0.03], [5.3, 2.7, z + 0.03], [4.1, 2.7, z + 0.03]], '#6b3f52', cam.sh([5.6, 2.2, z], [4.2, 1.2, z], '#ffb97c', 0.7));
  block(cam, [2.9, 10.3, 0, 0.3, z, z + 2.3], (n, p) => cam.face(ctx, p, n === 'top' ? '#5b6cae' : '#31407e', cam.sh([5.8, 0.3, z], [8.6, 0.3, z + 1], '#ffc58c', n === 'top' ? 0.7 : 0.2)));
  for (const x of [3.1, 6.6, 10.0]) block(cam, [x, x + 0.18, 0.3, 3.1, z + 2.0, z + 2.18], (n, p) => cam.face(ctx, p, n === 'front' ? '#cdd5f4' : '#8290cc', cam.sh([5.8, 2, z], [x + (x > 5.8 ? 1.2 : -1.2), 2, z], '#ffd7a6', 0.5)));
  const [lx, ly, lk] = cam.put([5.95, 2.3, z + 2.45]);
  halo(ctx, lx, ly, 4.4 * lk, AMBER.light, 0.6 * warm);
  cam.face(ctx, [[2.7, 3.15, z + 2.5], [10.5, 3.15, z + 2.5], [10.3, 3.75, z], [2.9, 3.75, z]], '#2b3a80', cam.sh([2.9, 3.2, z + 2.4], [7, 3.6, z], '#93a2e4', 0.7));
  cam.face(ctx, [[2.7, 3.0, z + 2.5], [10.5, 3.0, z + 2.5], [10.5, 3.17, z + 2.5], [2.7, 3.17, z + 2.5]], '#dfe4fa', cam.sh([5.6, 3, z], [8.5, 3, z], '#ffd7a6', 0.6));
  halo(ctx, lx, ly, 3.2 * lk, AMBER.light, 0.7 * warm);
  form(ctx, circlePts(lx, ly, 0.2 * lk, 24), '#fff4d4'); form(ctx, box(lx - 0.13 * lk, ly - 0.3 * lk, 0.26 * lk, 0.12 * lk), '#1a2658');
  // the number, large and of brass, on the boards between the windows
  const [nx, ny, nk] = cam.put([6.6, 4.35, z + 0.06]);
  const come = s2(lin(when.number - 0.3, when.number + 0.2, t));
  scaled(ctx, nx, ny, nk / 100, (c) => { form(c, circlePts(0, -72, 128, 60), '#26346e', sh(-130, -190, 40, -20, '#8fa0e0', 0.6)); form(c, circlePts(0, -72, 116, 60), '#34468c', sh(120, 40, -10, -60, '#ffc58c', 0.45)); DIGITS21(c, 190, come); });
  halo(ctx, nx, ny - 0.6 * nk, 2.4 * nk, AMBER.base, 0.34 * come);
  // the crown of a tree close to the lens, lower left
  const swing = 6 * Math.sin(t * 1.1);
  const crown = [[-90, 1170, 1], [-90, 780], [60, 706], [190, 748], [300, 726], [410, 820], [520, 868], [560, 980], [650, 1060], [640, 1170, 1]].map(([a, b, c1]) => [a + swing * (b < 900 ? 1 : 0.5), b + 190 * (1 - u) - 40, ...(c1 ? [1] : [])]);
  form(ctx, (c) => blob(c, crown), '#101b4a', sh(-90, 640, 260, 1000, '#5c4f8c', 0.6), sh(620, 760, 420, 980, '#7f8fdc', 0.4));
  for (let i = 0; i < 26; i++) { const [a, b] = [(i * 137) % 560, 760 + ((i * 89) % 260) + 190 * (1 - u)]; if (b > 740 + a * 0.45 + 60) form(ctx, circlePts(a + swing, b, 12 + ((i * 31) % 20), 16), i % 2 ? '#1c2a64' : '#2a2f6c'); }
  lamp(ctx, 1240, 420, { a: 0.3, tone: '#1c2660', near: 500, far: 1500 });
}
/** 1.47 ⇒ 1.48: we turn to the window of the half painted room and go out through it, it is evening outside */
export const throughTheWindow = way(0.7, 1.5, (ctx, u, { t, s, next }) => {
  const when = jerseyTimes(next);
  const out = still(1, (c) => overTheHouses(c, t, when));
  if (u > 0.9) { ctx.drawImage(out, 0, 0); return; }
  thePainters(ctx, t, painting(s), {
    view: roomViewAt(lin(0, 0.9, u)), shade: 1 - s2(lin(0.5, 0.88, u)), // the two walk out while we turn to the window
    outside: (c, hole) => {
      const [xs, ys] = [hole.map(([x]) => x), hole.map(([, y]) => y)];
      const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
      const k = Math.min(1, Math.max((x1 - x0) / W, (y1 - y0) / H, 0.3) * 1.15); // far away it moves little, near the window it fills the frame
      // it stands in the middle of the window, but always covers the part of it that we see
      const covering = (middle, from, to, size) => Math.max(Math.min(to, size) - (size * k) / 2, Math.min(Math.max(from, 0) + (size * k) / 2, middle));
      const [cx, cy] = [covering((x0 + x1) / 2, x0, x1, W), covering((y0 + y1) / 2, y0, y1, H)];
      c.drawImage(out, cx - (W * k) / 2, cy - (H * k) / 2, W * k, H * k);
      const warm = 1 - s2(lin(0.05, 0.55, u));
      if (warm > 0) { c.save(); c.globalAlpha *= warm; form(c, ALL, '#ffc27e', sh(0, y1, 0, y0, '#ff9a5c', 0.7)); c.restore(); }
    },
  });
});

// ── 1.49, the porch step ──
const SPRING = 'spring';
const garden = (season) => art(`1b garden ${season}`, W + 160, H + 80, (c) => {
  const warm = season === SPRING;
  c.translate(80, 40);
  c.drawImage(memo(`1b garden sky ${season}`, () => plate(W + 160, 760, (x, y) => 0.08 + 0.95 * Math.exp(-((Math.hypot((x - 1290) / 1.5, y - 560) / 430) ** 1.5)) + 0.16 * (y / 760), warm ? [[0, '#a86a92'], [0.35, '#d98fa2'], [0.7, '#ffc3a4'], [1, '#fff0cc']] : [[0, '#7f8fbe'], [0.35, '#a9b4d6'], [0.7, '#dcd8e4'], [1, '#fff4e4']], { grain: 0.28, seed: warm ? 21 : 22 })), -80, -40);
  // the other side of the street, low and far
  const far = (points, colour, lit) => form(c, points, colour, sh(1290, 480, 700, 600, lit, 0.7));
  for (const [x, w, h, r] of [[120, 250, 120, 90], [430, 220, 140, 80], [720, 240, 110, 92], [1560, 230, 130, 84], [1830, 240, 120, 90]]) { far([[x, 640], [x, 640 - h], [x + w / 2, 640 - h - r], [x + w, 640 - h], [x + w, 640]], warm ? '#9a6388' : '#8794bd', warm ? '#ffcaa8' : '#e4e4ee'); form(c, [[x - 14, 640 - h + 6], [x + w / 2, 640 - h - r - 12], [x + w + 14, 640 - h + 6], [x + w / 2, 640 - h - r + 14]], warm ? '#7a4c74' : '#f4f4fa'); form(c, box(x + w * 0.42, 640 - h * 0.7, 34, 44), '#ffd9a0'); }
  form(c, (q) => blob(q, [[-80, 660, 1], [-80, 612, 1], [300, 600], [900, 622], [1500, 598], [W + 80, 616, 1], [W + 80, 660, 1]]), warm ? '#93628a' : '#c2c8de');
  // lawn, the path to the gate, fence
  form(c, box(-80, 640, W + 160, 500), warm ? '#7f8a5c' : '#e3e7f2', sh(1290, 640, 1050, 900, warm ? '#ffd79c' : '#fffaf0', 0.7), sh(-80, 1000, 560, 760, warm ? '#4b4a5c' : '#9aa6ce', 0.8), sh(2000, 1000, 1640, 780, warm ? '#4b4a5c' : '#9aa6ce', 0.5));
  form(c, [[1010, 650], [1080, 650], [1180, 900], [760, 900]], warm ? '#c79a90' : '#f6f4fa', sh(1290, 640, 900, 860, warm ? '#ffe0b8' : '#ffffff', 0.7));
  for (let x = -60; x < W + 80; x += 46) if (x < 960 || x > 1110) { form(c, [[x, 700], [x, 628], [x + 11, 614], [x + 22, 628], [x + 22, 700]], warm ? '#e8c8cc' : '#eef0fa', sh(x + (x < 1290 ? 26 : -4), 0, x + 10, 0, '#fff6e0', 0.8)); }
  for (const y of [642, 676]) { form(c, box(-80, y, 1040, 9), warm ? '#d2a8b4' : '#d5daee'); form(c, box(1112, y, 900, 9), warm ? '#d2a8b4' : '#d5daee'); }
  // long shadow of the trunk towards us
  form(c, [[1262, 700], [1316, 700], [1180, 900], [1020, 900]], warm ? 'rgba(70,50,84,0.5)' : 'rgba(110,122,176,0.5)');
}, 1);
// the tree: branches grow by rule, the same for every season
const TREE = memo('1b porch tree', () => {
  const random = prng(149);
  const limbs = [];
  const tips = [];
  const grow2 = (x, y, a, long, w, depth) => {
    const bend = (random() - 0.5) * 0.5;
    const [mx, my] = [x + 0.55 * long * Math.cos(a + bend * 0.4), y + 0.55 * long * Math.sin(a + bend * 0.4)];
    const [ex, ey] = [x + long * Math.cos(a + bend), y + long * Math.sin(a + bend)];
    limbs.push({ points: [[x, y], [mx, my], [ex, ey]], radii: [w, w * 0.82, w * 0.62] });
    if (depth >= 2) tips.push([ex, ey, depth], [mx, my, depth]);
    if (depth >= 5) return;
    const count = depth < 1 ? 3 : 2 + (random() > 0.6 ? 1 : 0);
    for (let i = 0; i < count; i++) grow2(ex, ey, a + (i - (count - 1) / 2) * mix(0.62, 0.78, random()) + 0.16 * (random() - 0.5), long * mix(0.68, 0.84, random()), w * 0.62, depth + 1);
  };
  grow2(1290, 706, -Math.PI / 2 + 0.03, 176, 27, 0);
  return { limbs, tips };
});
const branches = (snow) => art(`1b porch tree ${snow}`, W, 760, (c) => {
  for (const { points, radii } of TREE.limbs) {
    if (!snow) form(c, limb(points, radii, 20), '#5b3350', sh(points[0][0] + 26, 0, points[0][0] - 6, 0, '#ffb48c', 0.55));
    else form(c, limb(points.map(([x, y]) => [x - 1, y - radii[0] * 0.55]), radii.map((r) => r * 0.62 + 1), 20), '#fbfbff');
  }
  // the foot of the trunk spreads into roots and stands in the grass, or in a heap of snow
  if (!snow) {
    form(c, (q) => blob(q, [[1262, 640, 1], [1262, 690], [1240, 716], [1196, 730, 1], [1262, 728], [1290, 734], [1326, 728], [1390, 732, 1], [1340, 714], [1318, 688], [1317, 640, 1]]), '#5b3350', sh(1330, 0, 1284, 0, '#ffb48c', 0.55));
    const random = prng(1490);
    for (let i = 0; i < 46; i++) { const x = 1186 + 214 * random(); const y = 728 + 10 * random(); form(c, limb([[x, y + 4], [x + 4 * (random() - 0.5), y - 9], [x + 10 * (random() - 0.5), y - 16 - 10 * random()]], [2.4, 1.8, 0.5], 5), random() > 0.5 ? '#8f9660' : '#5f6a50'); }
  } else form(c, (q) => blob(q, [[1176, 740, 1], [1220, 716], [1268, 702], [1312, 700], [1364, 716], [1410, 740, 1]]), '#fbfbff', sh(1180, 760, 1270, 720, '#b9c4e4', 0.7));
}, 1);
const cluster = (i) => art(`1b blossom ${i}`, 130, 130, (c) => {
  const random = prng(800 + i);
  for (let n = 0; n < 17; n++) { const a = 6.283 * random(); const r = 44 * Math.sqrt(random()); const [x, y] = [65 + r * Math.cos(a), 65 + r * 0.8 * Math.sin(a)]; form(c, circlePts(x, y, 10 + 8 * random(), 14), ['#f3a9bd', '#e58aa8', '#ffc9cf', '#ffe0d8'][Math.floor(random() * 4)], sh(x + 14, y - 14, x - 4, y + 2, '#fff2e4', 0.7)); }
}, 1);
export const porchTimes = (s) => { const from = s.w('samuel') + 0.35; const to = s.w('half years') + 0.3; const step = (to - from) / 4; return { start: s.a, end: s.b, samuel: s.w('samuel'), penelope: s.w('penelope'), turns: [0, 1, 2, 3].map((i) => from + i * step), step }; };
/** 1 = blossom, 0 = snow, for a place that changes `late` 0..1 after the first */
const seasonAt = (t, when, late = 0) => when.turns.reduce((value, at, i) => { const u = s2(lin(at + 0.45 * late * when.step, at + (0.45 * late + 0.55) * when.step, t)); return mix(value, i % 2, u); }, 1);

export function porchStep(ctx, t, when, { roof = 1 } = {}) {
  const drift = lin(when.start, when.end, t);
  const bloom = seasonAt(t, when, 0.5);
  const cam = { x: mix(-10, 12, drift), z: mix(1, 1.13, drift) }; // half year by half year we come closer to the two
  ctx.save(); ctx.translate(840, 640); ctx.scale(cam.z, cam.z); ctx.translate(-840 - cam.x, -640);
  ctx.drawImage(garden(SPRING), -80, -40, W + 160, H + 80);
  if (bloom < 1) { ctx.save(); ctx.globalAlpha *= 1 - bloom; ctx.drawImage(garden('winter'), -80, -40, W + 160, H + 80); ctx.restore(); }
  halo(ctx, 1290, 590, 420, bloom > 0.5 ? '#ffd9a0' : '#fff4e0', 0.5 + 0.04 * Math.sin(t * 1.4));
  const sway = 2.4 * Math.sin(t * 1.2);
  ctx.save(); ctx.transform(1, 0, -sway / 700, 1, (sway / 700) * 706, 0);
  ctx.drawImage(branches(0), 0, 0);
  if (bloom < 1) { ctx.save(); ctx.globalAlpha *= 1 - bloom; ctx.drawImage(branches(1), 0, 0); ctx.restore(); }
  TREE.tips.forEach(([x, y, depth], i) => {
    const size = seasonAt(t, when, ((i * 0.618) % 1)) * mix(0.62, 1.1, (i * 0.377) % 1) * (depth > 3 ? 1 : 0.8);
    if (size < 0.04) return;
    const s = 122 * size;
    ctx.drawImage(cluster(i % 6), x - s / 2 + 1.6 * Math.sin(t * 1.7 + i), y - s / 2, s, s);
  });
  ctx.restore();
  // petals and snow come down, petals turn on their way
  const random = prng(150);
  for (let i = 0; i < 90; i++) {
    const [px, offset, r, wave, speed] = [random(), random(), random(), random(), random()];
    const u = (t * mix(0.16, 0.3, speed) + offset) % 1;
    const snow = i % 2;
    const a = (snow ? 1 - bloom : bloom) * Math.min(1, 6 * u, 6 * (1 - u));
    if (a < 0.03) continue;
    const [x, y] = [mix(snow ? -40 : 820, snow ? W + 40 : 1760, px) - 90 * u + 26 * Math.sin(t * 1.5 + wave * 6.3), mix(120, 890, u)];
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(t * 2 * (wave - 0.5) + wave * 6);
    if (snow) form(ctx, circlePts(0, 0, 3 + 5 * r, 12), '#ffffff'); else form(ctx, (c) => blob(c, [[-9 - 4 * r, 0, 1], [0, -6], [9 + 4 * r, 0], [0, 5]]), i % 4 ? '#ffc4cf' : '#f3a2b8');
    ctx.restore();
  }
  // the mailbox by the path, their names on it
  const [mx, my] = [330, 420];
  form(ctx, limb([[mx + 6, my + 150], [mx + 10, 900]], [15, 16], 4), '#6a4258', sh(mx + 30, 0, mx, 0, '#ffd0a4', 0.8));
  form(ctx, [[mx - 226, my + 160], [mx + 230, my + 160], [mx + 60, 900], [mx - 330, 900]], bloom > 0.5 ? 'rgba(70,50,84,0.28)' : 'rgba(110,122,176,0.28)');
  form(ctx, (c) => { c.moveTo(mx - 232, my + 158); c.lineTo(mx - 232, my - 34); c.quadraticCurveTo(mx - 232, my - 84, mx - 176, my - 84); c.lineTo(mx + 190, my - 84); c.quadraticCurveTo(mx + 238, my - 84, mx + 238, my - 34); c.lineTo(mx + 238, my + 158); c.closePath(); }, '#efe2da', sh(mx + 260, my - 40, mx + 40, my + 30, '#fffaf0', 0.9), sh(mx - 250, my + 190, mx - 60, my + 60, '#a98aa6', 0.85));
  form(ctx, limb([[mx - 232, my - 26], [mx - 232, my + 158]], [6, 6], 4), '#c4a8b8'); form(ctx, box(mx - 236, my + 150, 478, 14), '#b795a8');
  if (bloom < 1) { ctx.save(); ctx.globalAlpha *= 1 - bloom; form(ctx, (c) => blob(c, [[mx - 238, my - 50, 1], [mx - 190, my - 108], [mx, my - 120], [mx + 196, my - 106], [mx + 244, my - 50, 1], [mx, my - 72]]), '#ffffff', sh(mx, my - 40, mx, my - 90, '#b9c4e4', 0.6)); ctx.restore(); }
  const said = (at) => s2(lin(at - 0.12, at + 0.2, t));
  ctx.save(); ctx.globalAlpha *= said(when.samuel); type(ctx, 'SAMUEL', mx + 4, my + 22, { size: 82, align: 'center', color: '#3a2140' }); ctx.restore();
  ctx.save(); ctx.globalAlpha *= said(when.penelope); type(ctx, '& PENELOPE', mx + 4, my + 98, { size: 70, align: 'center', color: '#3a2140' }); ctx.restore();
  ctx.save(); ctx.globalAlpha *= said(when.penelope + 0.4); type(ctx, 'NAMES CHANGED', mx + 4, my + 140, { size: 27, font: 'sans', weight: 600, align: 'center', color: '#6a4a68', sp: 1 }); ctx.restore();
  // the porch: the step runs through the picture, both sit on it
  form(ctx, box(-80, 858, W + 160, 300), '#8b6272', sh(1290, 850, 1080, 1010, '#ffd6ac', 0.75), sh(-80, 1100, 620, 940, '#3f2a4c', 0.85), sh(W + 80, 1100, 1640, 960, '#3f2a4c', 0.6));
  for (const y of [900, 958, 1034]) form(ctx, box(-80, y, W + 160, 5), 'rgba(62,36,66,0.6)');
  if (bloom < 1) { ctx.save(); ctx.globalAlpha *= (1 - bloom) * 0.9; form(ctx, (c) => blob(c, [[-80, 868, 1], [-80, 850, 1], [300, 846], [640, 854, 1], [640, 868, 1]]), '#fbfbff'); form(ctx, (c) => blob(c, [[1300, 868, 1], [1300, 852, 1], [1600, 845], [W + 80, 850, 1], [W + 80, 868, 1]]), '#fbfbff'); ctx.restore(); }
  const sink = s2(lin(when.turns[0], when.end, t));
  const breath = 3 * Math.sin(t * 1.6);
  for (const [x, h, who, side, nod, lean] of [[846, 940, WHO.samuel, -1, -0.95, 0.022], [1066, 880, WHO.penelope, 1, -0.8, -0.05]]) {
    // the shadow comes over the boards towards us
    form(ctx, (c) => blob(c, [[x - 132, 862, 1], [x + 132, 862, 1], [x + 40 + side * 20, 990], [x - 60 + side * 20, 1090, 1], [x - 270 + side * 20, 1090, 1]]), 'rgba(44,26,54,0.55)');
    inside(ctx, box(-80, -80, W + 160, 80 + 888), (c) => {
      scaled(c, x, 888 + h * 0.43 + breath * 0.6, h / 1000, (q) => {
        q.rotate(lean * (side > 0 ? mix(0.6, 1.1, sink) + 2.3 * s2(lin(when.turns[2] - 0.1, when.turns[3] + 0.6, t)) : mix(0.6, 1.25, sink))); // in the last half year she leans on him
        personF(q, 0, 0, 1000, { ...who, back: 1, arms: 'none', t: t + side, l: 0.2, r: 0.95, nod: nod * mix(0.05, 1, sink), turn: -side * 0.35 * sink, shade: 0.75 });
        // arms round the knees: the sleeves run down in front of the body, only their outer side is seen
        for (const s of [-1, 1]) form(q, limb([[s * 104, -756], [s * 134, -610], [s * 92, -470], [s * 40, -430]], [47, 48, 44, 36], 40), who.look.coat[0], sh(s * 104 + 84, -700, s * 104 + 8, -640, who.look.coat[1], s > 0 ? 0.85 : 0.35), sh(s * 104 - 80, -480, s * 104 - 6, -560, who.look.coat[2], 0.8));
      });
    });
    form(ctx, (c) => blob(c, [[x - 150, 900], [x - 120, 866], [x, 858], [x + 120, 866], [x + 150, 900], [x, 912]]), who.look.coat[0], sh(x + 160, 850, x + 10, 890, who.look.coat[1], 0.5), sh(x, 920, x, 880, who.look.coat[2], 0.8));
  }
  // post and roof edge of the porch, dark, close to us
  form(ctx, box(1696, -80, 88, 1000), '#7a4c66', sh(1690, 0, 1730, 0, '#ffd6ac', 0.9), sh(1800, 0, 1730, 0, '#3f2a4c', 0.85));
  form(ctx, box(1676, 836, 128, 40), '#8b5c74', sh(1670, 0, 1730, 0, '#ffd6ac', 0.9));
  form(ctx, box(-80, -90, W + 160, 136), '#5a3858', sh(0, 60, 0, 10, '#ffc4a0', 0.65));
  form(ctx, box(-80, 40, W + 160, 12), '#a8707e');
  ctx.restore();
  lamp(ctx, 1000, 540, { a: 0.94 * roof, tone: '#40306e', near: 330, far: 1160 });
}
/** 1.48 ⇒ 1.49: the camera sinks down the house, the porch roof goes past, and under it they sit */
export const downThePorch = way(0.62, 1.4, (ctx, u, { t, s, next }) => {
  const v = s2(u);
  const band = 420;
  const shift = v * (H + band);
  ctx.save(); ctx.translate(0, -shift); if (shift < H) overTheHouses(ctx, t, jerseyTimes(s)); ctx.restore();
  ctx.save(); ctx.translate(0, H + band - shift);
  if (shift > band) porchStep(ctx, t, porchTimes(next));
  // shingles of the porch roof, seen from above, then its white edge
  form(ctx, box(-80, -band - 60, W + 160, band + 66), '#2b3a80', sh(200, -band, 900, 0, '#7f8fdc', 0.5), sh(0, 40, 0, -120, '#5a3858', 0.9));
  for (let row = 0; row < 7; row++) for (let i = -1; i < 17; i++) { const [x, y] = [i * 122 + (row % 2) * 61, -band - 50 + row * 62]; form(ctx, [[x, y], [x + 118, y], [x + 118, y + 60], [x, y + 60]], null, sh(0, y + 64, 0, y + 30, '#141d50', 0.8)); form(ctx, box(x + 118, y, 4, 60), '#141d50'); }
  form(ctx, box(-80, -14, W + 160, 28), '#d9b9c4', sh(0, 16, 0, -4, '#a8707e', 0.8));
  ctx.restore();
});
